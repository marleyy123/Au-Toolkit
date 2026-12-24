import { initializeApp, getApps, getApp } from "firebase/app";
import {
  getFirestore,
  setLogLevel,
  doc,
  getDoc,
  getDocFromServer,
  collection,
  getDocs,
  setDoc,
  deleteDoc,
  onSnapshot,
  writeBatch,
  Firestore,
} from "firebase/firestore";
import {
  migrateLocalImageReference,
  uploadDataUrlToCloudMedia,
  replaceTransientImageUrlsDeep,
} from "./utils/imageManager";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  sendEmailVerification,
  updatePassword,
  updateProfile,
  deleteUser,
  signOut,
  onAuthStateChanged,
  User,
  Auth,
} from "firebase/auth";
import { ensureDataUrlUnderSize } from "./utils/imageCompressor";

// The config is injected via Vite environment variables
const DEFAULT_AUTH_DOMAIN = "auth.autoolkit.com";
const resolvedProjectId = import.meta.env.VITE_FIREBASE_PROJECT_ID || "";
// Semua platform (iOS, Android, Desktop) memakai satu authDomain yang sama.
// Nilai dari env diprioritaskan; fallback ke custom auth domain production.
const resolvedAuthDomain =
  import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || DEFAULT_AUTH_DOMAIN;
const resolvedDatabaseId =
  import.meta.env.VITE_FIREBASE_DATABASE_ID || "(default)";
const resolvedApiKey = import.meta.env.VITE_FIREBASE_API_KEY || "";
const resolvedAppId = import.meta.env.VITE_FIREBASE_APP_ID || "";
let redirectResultProcessing: Promise<void> | null = null;

if (!resolvedProjectId) {
  throw new Error(
    "[Firebase Config Error] Missing Firebase Project ID in configuration.",
  );
}
if (!resolvedApiKey) {
  throw new Error(
    "[Firebase Config Error] Missing API Key in Firebase configuration.",
  );
}

export const firebaseConfig = {
  projectId: resolvedProjectId,
  appId: resolvedAppId,
  apiKey: resolvedApiKey,
  authDomain: resolvedAuthDomain,
  firestoreDatabaseId: resolvedDatabaseId,
  storageBucket:
    import.meta.env.VITE_FIREBASE_STORAGE_BUCKET ||
    `${resolvedProjectId}.firebasestorage.app`,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "",
};

export const app =
  getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Silence non-critical backend connection warnings (e.g. offline fallback warnings)
try {
  setLogLevel("silent");
} catch {
  // Ignore in environments where setLogLevel is restricted
}

export const db: Firestore =
  !firebaseConfig.firestoreDatabaseId ||
  firebaseConfig.firestoreDatabaseId === "(default)"
    ? getFirestore(app)
    : getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth: Auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });

console.log("[Firestore] Initializing Firestore instance...", {
  projectId: firebaseConfig.projectId,
  databaseId: firebaseConfig.firestoreDatabaseId || "(default)",
});

// Local Auth Mock State & Persistence helpers
const LOCAL_AUTH_STORAGE_KEY = "au_auth_user";
const authListeners: Array<(user: any) => void> = [];

export function getStoredAuthUser(): any {
  try {
    const saved = localStorage.getItem(LOCAL_AUTH_STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (e) {
    console.warn("Error reading stored auth user:", e);
  }
  return null;
}

export function setStoredAuthUser(user: any) {
  try {
    if (user) {
      localStorage.setItem(LOCAL_AUTH_STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(LOCAL_AUTH_STORAGE_KEY);
    }
    // Notify custom auth listeners
    authListeners.forEach((cb) => {
      try {
        cb(user || auth.currentUser || null);
      } catch (e) {}
    });
  } catch (e) {}
}

// Detect any iOS / iPadOS device across all browsers
// Safari, Chrome iOS, and in-app WebViews.
export const isIOSDevice = (): boolean => {
  if (typeof navigator === "undefined") return false;

  return (
    /iP(hone|ad|od)/i.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
  );
};

// Platform untuk keperluan logging/diagnostik. Tidak mengubah alur login.
export const getAuthPlatform = (): "ios" | "android" | "desktop" => {
  if (typeof navigator === "undefined") return "desktop";
  if (isIOSDevice()) return "ios";
  if (/Android/i.test(navigator.userAgent)) return "android";
  return "desktop";
};

// iOS redirect state flag
const IOS_REDIRECT_FLAG = "au_ios_redirect_app";

// Safely read redirect flag
function isIOSRedirectPending(): boolean {
  try {
    return localStorage.getItem(IOS_REDIRECT_FLAG) === "1";
  } catch {
    return false;
  }
}

// Safely clear redirect flag
function clearIOSRedirectFlag(): void {
  try {
    localStorage.removeItem(IOS_REDIRECT_FLAG);
  } catch {
    // Ignore unavailable localStorage
  }
}

// Send sanitized iOS authentication diagnostics to Vercel
function sendIOSAuthDebug(
  event: string,
  details: {
    stage?: string;
    authApp?: string;
    authDomain?: string;
    errorCode?: string;
    redirectFlag?: boolean;
    hasUser?: boolean;
    platform?: string;
  } = {},
): void {
  if (typeof window === "undefined") return;

  const payload = {
    event,
    session: "ios-auth-debug",
    ...details,
  };

  void fetch("/api/ios-auth-debug", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
    keepalive: true,
  }).catch((error) => {
    console.warn("[Auth Debug] Failed to send diagnostic log:", error);
  });
}

// Guard agar klik ganda tidak memicu login/redirect ganda.
let googleSignInInFlight = false;

function saveIOSFlagTrace(stage: string, details: Record<string, unknown>) {
  try {
    const key = "au_ios_flag_trace";
    const existing = JSON.parse(sessionStorage.getItem(key) || "[]");

    existing.push({
      time: new Date().toISOString(),
      stage,
      ...details,
    });

    sessionStorage.setItem(key, JSON.stringify(existing));
  } catch (error) {
    console.error("[IOS FLAG TRACE] Failed to save:", error);
  }
}

// Memulai Google Sign-In Redirect memakai Firebase Auth instance utama.
// Browser akan navigasi keluar; hasilnya diproses di processPendingRedirectResult().

async function startGoogleRedirect(stage: string): Promise<null> {
  const platform = getAuthPlatform();
  const isIOS = platform === "ios";
  let flagSaved = false;

  console.log("[IOS FLAG TRACE] Before save", {
    platform,
    isIOS,
    hostname: window.location.hostname,
    localStorageAvailable: (() => {
      try {
        return typeof localStorage !== "undefined";
      } catch {
        return false;
      }
    })(),
  });

  if (isIOS) {
    try {
      localStorage.setItem(IOS_REDIRECT_FLAG, "1");
      flagSaved = localStorage.getItem(IOS_REDIRECT_FLAG) === "1";

      console.log("[IOS FLAG TRACE] After save", {
        flagSaved,
        storedValue: localStorage.getItem(IOS_REDIRECT_FLAG),
      });
    } catch (storageError) {
      console.error("[IOS FLAG TRACE] Storage failed", storageError);
    }
  }

  console.log("[IOS FLAG TRACE] Before Firebase redirect", {
    platform,
    isIOS,
    flagSaved,
    storedValue: (() => {
      try {
        return localStorage.getItem(IOS_REDIRECT_FLAG);
      } catch {
        return "unavailable";
      }
    })(),
    authDomain: auth.config.authDomain,
  });

  saveIOSFlagTrace("AFTER_SAVE", {
  platform,
  isIOS,
  flagSaved,
  storedValue: localStorage.getItem(IOS_REDIRECT_FLAG),
  authDomain: auth.config.authDomain,
});
saveIOSFlagTrace("AFTER_SAVE", {
  platform,
  isIOS,
  flagSaved,
  storedValue: localStorage.getItem(IOS_REDIRECT_FLAG),
  authDomain: auth.config.authDomain,
});

  sendIOSAuthDebug(
    isIOS ? "IOS_REDIRECT_STARTED" : "REDIRECT_FALLBACK_STARTED",
    {
      stage,
      platform,
      authApp: auth.app.name,
      authDomain: auth.config.authDomain,
      redirectFlag: flagSaved,
    },
  );

  try {
    await signInWithRedirect(auth, googleProvider);
  } catch (redirectError) {
    if (isIOS) clearIOSRedirectFlag();
    throw redirectError;
  }

  return null;
}


// Google Sign-in
// iOS: Redirect using the primary Firebase Auth instance.
// Android/Desktop: Keep the existing Popup behavior.
export async function signInWithGoogle(
  loginHint?: string,
): Promise<User | null> {
  if (googleSignInInFlight) return null;
  googleSignInInFlight = true;

  try {
    if (loginHint?.trim()) {
      googleProvider.setCustomParameters({
        prompt: "select_account",
        login_hint: loginHint.trim().toLowerCase(),
      });
    } else {
      googleProvider.setCustomParameters({
        prompt: "select_account",
      });
    }

    // iOS uses redirect with the SAME primary Firebase Auth instance.
    if (isIOSDevice()) {
      return await startGoogleRedirect("before_sign_in_redirect");
    }

    // Android/Desktop: Keep Popup authentication.
    const result = await signInWithPopup(auth, googleProvider);

    if (result?.user) {
      setStoredAuthUser({
        uid: result.user.uid,
        email: result.user.email,
        displayName: result.user.displayName,
        photoURL: result.user.photoURL,
      });

      return result.user;
    }

    return null;
  } catch (error: any) {
    const code = error?.code || "";

    // User closed popup or browser blocked popup.
    if (
      code === "auth/popup-closed-by-user" ||
      code === "auth/cancelled-popup-request" ||
      error?.message?.includes("popup-closed-by-user") ||
      error?.message?.includes("cancelled-popup-request")
    ) {
      if (isIOSDevice()) {
        console.warn(
          "[Auth] iOS popup closed/blocked, falling back to redirect...",
        );
        return await startGoogleRedirect("popup_fallback");
      }

      return null;
    }

    // Domain belum diizinkan di Firebase: redirect tidak akan menyelesaikannya,
    // jadi jangan fallback. Log jelas lalu teruskan error ke pemanggil.
    if (code === "auth/unauthorized-domain") {
      const platform = getAuthPlatform();
      console.error(
        "[Auth] auth/unauthorized-domain: domain aplikasi belum ada di Firebase Console > Authentication > Settings > Authorized domains.",
        {
          currentHost:
            typeof window !== "undefined" ? window.location.hostname : "",
          authDomain: auth.config.authDomain,
          platform,
        },
      );
      sendIOSAuthDebug("AUTH_UNAUTHORIZED_DOMAIN", {
        stage: "google_sign_in",
        platform,
        authApp: auth.app.name,
        authDomain: auth.config.authDomain,
        errorCode: code,
        redirectFlag: isIOSRedirectPending(),
      });
      throw error;
    }

    // Fallback when popup is blocked or unsupported.
    if (
      code === "auth/popup-blocked" ||
      code === "auth/operation-not-supported-in-this-environment"
    ) {
      console.warn(
        "[Auth] Popup blocked/unsupported, falling back to redirect...",
      );

      return await startGoogleRedirect(
        code === "auth/popup-blocked"
          ? "popup_blocked_fallback"
          : "popup_unsupported_fallback",
      );
    }

    console.error("[Auth] Google sign-in error:", code || error);
    throw error;
  } finally {
    googleSignInInFlight = false;
  }
}

export async function deleteSignedInAuthUser(): Promise<void> {
  const currentUser = auth.currentUser;
  if (!currentUser) return;
  try {
    await deleteUser(currentUser);
  } finally {
    setStoredAuthUser(null);
  }
}

// Email/Password Sign-in helper
async function requireVerifiedEmail(user: User): Promise<void> {
  if (user.emailVerified) return;
  let sent = false;
  try {
    await sendEmailVerification(user);
    sent = true;
  } catch (error) {
    console.warn(
      "Email verification delivery failed:",
      (error as { code?: string }).code || "unknown",
    );
  } finally {
    await signOutUser();
  }
  throw Object.assign(
    new Error(
      sent
        ? "Email verifikasi telah dikirim. Buka tautan di inbox/spam, lalu masuk kembali."
        : "Email belum terverifikasi. Coba masuk kembali nanti untuk mengirim tautan verifikasi.",
    ),
    { code: "auth/email-not-verified" },
  );
}

export async function signInWithEmail(
  email: string,
  pass: string,
): Promise<User> {
  const cleanEmail = email.trim();
  const res = await signInWithEmailAndPassword(auth, cleanEmail, pass);
  if (res?.user) {
    await requireVerifiedEmail(res.user);
    const userPayload = {
      uid: res.user.uid,
      email: res.user.email,
      displayName: res.user.displayName || cleanEmail.split("@")[0],
      photoURL: res.user.photoURL,
    };
    setStoredAuthUser(userPayload);
    return res.user;
  }
  throw new Error("Gagal masuk. Periksa kembali email dan password.");
}

// Firebase owns password-reset delivery. The app never receives or persists a
// replacement password through this flow.
export async function requestPasswordReset(email: string): Promise<void> {
  const cleanEmail = email.trim().toLowerCase();
  if (!cleanEmail) {
    throw new Error("auth/missing-email");
  }
  await sendPasswordResetEmail(auth, cleanEmail);
}

// Update only the currently authenticated Firebase user's credential. Password
// values are deliberately not copied into app state persistence or Firestore.
export async function updateCurrentUserPassword(
  newPassword: string,
): Promise<void> {
  const currentUser = auth.currentUser;
  if (!currentUser) {
    const error = new Error(
      "User must be signed in before changing password.",
    ) as Error & { code?: string };
    error.code = "auth/requires-authentication";
    throw error;
  }
  await updatePassword(currentUser, newPassword);
}

// Email/Password Sign-up helper
export async function signUpWithEmail(
  email: string,
  pass: string,
  displayName?: string,
): Promise<User> {
  const cleanEmail = email.trim();
  const cleanName =
    displayName?.trim() || cleanEmail.split("@")[0] || "AU Member";
  const res = await createUserWithEmailAndPassword(auth, cleanEmail, pass);
  if (res?.user) {
    if (cleanName) {
      await updateProfile(res.user, { displayName: cleanName }).catch(() => {});
    }
    await requireVerifiedEmail(res.user);
    const userPayload = {
      uid: res.user.uid,
      email: res.user.email,
      displayName: cleanName,
      photoURL: res.user.photoURL,
    };
    setStoredAuthUser(userPayload);
    return res.user;
  }
  throw new Error("Gagal mendaftar akun baru.");
}

// Sign-out helper
export async function signOutUser(): Promise<void> {
  setStoredAuthUser(null);
  try {
    await signOut(auth);
  } catch (error) {
    console.warn("Sign-out error:", error);
  }
}

async function processPendingRedirectResult(): Promise<void> {
  if (redirectResultProcessing) {
    return redirectResultProcessing;
  }

  redirectResultProcessing = (async () => {
    const usedIOSRedirect = isIOSRedirectPending();

    try {
      // Always use the primary Firebase Auth instance.
      const authInstance = auth;

      console.log("[Auth Debug] Redirect flag:", usedIOSRedirect);
      console.log("[Auth Debug] Auth app:", authInstance.app.name);
      console.log("[Auth Debug] Auth domain:", authInstance.config.authDomain);

      console.log("[IOS AUTH TRACE] Before getRedirectResult", {
        currentUserExists: Boolean(authInstance.currentUser),
        authStateReady: false,
      });

      const result = await getRedirectResult(authInstance);

      console.log("[IOS AUTH TRACE] After getRedirectResult", {
        resultExists: Boolean(result),
        resultUserExists: Boolean(result?.user),
        currentUserExists: Boolean(authInstance.currentUser),
        providerId: result?.providerId ?? null,
      });

      await authInstance.authStateReady();

      console.log("[IOS AUTH TRACE] After authStateReady", {
        currentUserExists: Boolean(authInstance.currentUser),
        currentUserUidExists: Boolean(authInstance.currentUser?.uid),
        emailExists: Boolean(authInstance.currentUser?.email),
      });

      sendIOSAuthDebug("REDIRECT_RESULT_RECEIVED", {
        stage: "get_redirect_result_completed",
        authApp: authInstance.app.name,
        authDomain: authInstance.config.authDomain,
        redirectFlag: usedIOSRedirect,
        hasUser: Boolean(result?.user),
        platform: getAuthPlatform(),
      });

      if (!result?.user) {
        const hasSession = Boolean(authInstance.currentUser);

        sendIOSAuthDebug("REDIRECT_RESULT_EMPTY", {
          stage: "redirect_result_has_no_user",
          authApp: authInstance.app.name,
          authDomain: authInstance.config.authDomain,
          redirectFlag: usedIOSRedirect,
          hasUser: hasSession,
          platform: getAuthPlatform(),
        });

        console.warn("[Auth Debug] Redirect result kosong!", { hasSession });

        // Flag hanya dibersihkan jika hasil kosong DAN tidak ada user terautentikasi.
        // Jika sesi sudah ada, flag dipertahankan sebagai konteks debugging.
        if (!hasSession) {
          clearIOSRedirectFlag();
        }
        return;
      }

      const authenticatedUser = result.user;

      if (!authenticatedUser.email) {
        throw new Error("Email Google tidak ditemukan.");
      }

      const userPayload = {
        uid: authenticatedUser.uid,
        email: authenticatedUser.email,
        displayName: authenticatedUser.displayName,
        photoURL: authenticatedUser.photoURL,
      };

      // Kegagalan localStorage (mis. mode private iOS) tidak boleh
      // membatalkan autentikasi yang sebenarnya sudah berhasil.
      try {
        localStorage.setItem(
          "au_user_email",
          authenticatedUser.email.trim().toLowerCase(),
        );
      } catch (storageError) {
        console.warn("[Auth] Could not persist au_user_email:", storageError);
      }

      clearIOSRedirectFlag();

      setStoredAuthUser(userPayload);

      try {
        window.dispatchEvent(
          new CustomEvent("au:auth:redirect-resolved", {
            detail: {
              user: userPayload,
            },
          }),
        );
      } catch (eventError) {
        console.warn("[Auth] Could not dispatch redirect event:", eventError);
      }

      console.log("[Auth] Redirect authentication completed.", {
        uid: authenticatedUser.uid,
        email: authenticatedUser.email,
      });
    } catch (err: any) {
      sendIOSAuthDebug("REDIRECT_PROCESSING_FAILED", {
        stage: "process_pending_redirect_result",
        authApp: auth.app.name,
        authDomain: auth.config.authDomain,
        errorCode: err?.code || "unknown",
        redirectFlag: isIOSRedirectPending(),
        hasUser: Boolean(auth.currentUser),
        platform: getAuthPlatform(),
      });

      console.error(
        "[Auth] Redirect result processing failed:",
        err?.code,
        err?.message,
        "instance:",
        auth.app.name,
      );

      // Flag redirect sengaja TIDAK dihapus saat error agar konteks redirect
      // tetap tersedia untuk debugging. Flag dibersihkan saat redirect berhasil
      // diproses, hasilnya kosong tanpa user, atau sign-in berikutnya dimulai.

      // Allow another attempt if processing failed.
      redirectResultProcessing = null;
    }
  })();

  return redirectResultProcessing;
}

// Listen to Auth State
export function onAuthUserChanged(callback: (user: any) => void): () => void {
  authListeners.push(callback);

  void processPendingRedirectResult();

  // Immediately notify listener with stored user or firebase current user
  const initialUser = auth.currentUser || getStoredAuthUser();
  if (initialUser) {
    try {
      callback(initialUser);
    } catch (e) {}
  }

  const unsubscribeFirebase = onAuthStateChanged(
    auth,
    (firebaseUser) => {
      if (firebaseUser) {
        const userPayload = {
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          displayName: firebaseUser.displayName,
          photoURL: firebaseUser.photoURL,
        };
        setStoredAuthUser(userPayload);
        callback(firebaseUser);
      } else {
        // Jangan kirim "belum login" sebelum redirect result selesai diproses,
        // supaya aplikasi tidak menampilkan halaman login terlalu cepat.
        void (redirectResultProcessing ?? Promise.resolve()).then(() => {
          // Jika user sudah terisi, onAuthStateChanged akan memanggil callback sendiri.
          if (auth.currentUser) return;

          sendIOSAuthDebug("AUTH_STATE_NULL", {
            stage: "after_redirect_processing",
            authApp: auth.app.name,
            authDomain: auth.config.authDomain,
            redirectFlag: isIOSRedirectPending(),
            hasUser: false,
          });

          const stored = getStoredAuthUser();
          callback(stored || null);
        });
      }
    },
    (error) => {
      console.warn("Firebase onAuthStateChanged error handled safely:", error);
      const stored = getStoredAuthUser();
      callback(stored || null);
    },
  );

  return () => {
    const idx = authListeners.indexOf(callback);
    if (idx !== -1) {
      authListeners.splice(idx, 1);
    }
    try {
      unsubscribeFirebase();
    } catch (e) {}
  };
}

// Menunggu Firebase selesai memulihkan sesi, termasuk hasil redirect iOS.
// Dipakai oleh boot aplikasi agar tidak memeriksa akses sebelum auth.currentUser siap.
export async function waitForAuthReady(timeoutMs = 10000): Promise<void> {
  await Promise.race([
    new Promise<void>((resolve) => {
      let done = false;
      let unsub: (() => void) | null = null;
      const finish = () => {
        if (done) return;
        done = true;
        try {
          unsub?.();
        } catch {}
        resolve();
      };
      unsub = onAuthStateChanged(auth, finish, finish);
      if (done) {
        try {
          unsub();
        } catch {}
      }
    }),
    new Promise<void>((resolve) => setTimeout(resolve, timeoutMs)),
  ]);

  // Pastikan hasil redirect (jika ada) sudah selesai diproses.
  await processPendingRedirectResult();
}

// Sanitize email or ID to safe Firestore doc id
export function sanitizeUserKey(emailOrId: string): string {
  if (!emailOrId) return "anonymous_user";
  return emailOrId.toLowerCase().replace(/[^a-z0-9_-]/g, "_");
}

/**
 * Recursively removes all `undefined` values from an object or array.
 * This guarantees that Firestore WriteBatch, setDoc, or updateDoc will NEVER throw:
 * "Unsupported field value: undefined"
 */
export function removeUndefinedDeep<T = any>(value: T): T {
  if (value === undefined) {
    return null as any;
  }
  if (value === null || typeof value !== "object") {
    return value;
  }
  if (Array.isArray(value)) {
    return value.map((item) =>
      item === undefined ? null : removeUndefinedDeep(item),
    ) as any;
  }
  const cleanObj: Record<string, any> = {};
  for (const [k, v] of Object.entries(value)) {
    if (v !== undefined) {
      cleanObj[k] = removeUndefinedDeep(v);
    }
  }
  return cleanObj as T;
}

// Safely sanitizes any payload before sending to Firestore to guarantee
// 1. All `undefined` values are completely stripped (preventing Firestore WriteBatch errors)
// 2. It remains well below the hard 1MB (1,048,576 byte) document limit.

async function sanitizeObjectForFirestore(
  obj: any,
  maxDocBytes = 750_000,
): Promise<any> {
  if (!obj) return obj;

  const uid = auth.currentUser?.uid;

  // Jangan izinkan referensi lokal masuk Firestore tanpa identitas pemilik.
  if (!uid && containsLocalMediaReference(obj)) {
    throw new Error("LOCAL_MEDIA_MIGRATION_AUTH_REQUIRED");
  }

  // Migrasi dilakukan di luar try agar kegagalan migrasi selalu membatalkan write.
  const migrated = uid ? await migrateLocalMediaDeep(obj, uid) : obj;

  const cleaned = removeUndefinedDeep(replaceTransientImageUrlsDeep(migrated));

  // Jika masih tersisa referensi IndexedDB yang tidak dapat dimigrasi dari device ini,
  // bersihkan referensi tersebut agar tidak menggagalkan seluruh sinkronisasi Firestore.
  const payloadToPersist = containsLocalMediaReference(cleaned)
    ? stripUnmigratedLocalMedia(cleaned)
    : cleaned;

  try {
    let rawStr = JSON.stringify(payloadToPersist);

    if (rawStr.length < maxDocBytes) {
      return payloadToPersist;
    }

    const cloned = JSON.parse(rawStr);
    const targetSizes = [75_000, 45_000, 25_000, 15_000];

    for (const targetSize of targetSizes) {
      const sanitizeDeep = async (node: any) => {
        if (!node || typeof node !== "object") return;

        for (const key of Object.keys(node)) {
          const value = node[key];

          if (
            typeof value === "string" &&
            value.startsWith("data:image/") &&
            value.length > targetSize
          ) {
            node[key] = await ensureDataUrlUnderSize(value, targetSize);
          } else if (value && typeof value === "object") {
            await sanitizeDeep(value);
          }
        }
      };

      await sanitizeDeep(cloned);
      rawStr = JSON.stringify(cloned);

      if (rawStr.length < maxDocBytes) break;
    }

    return removeUndefinedDeep(cloned);
  } catch (error) {
    // Jika kompresi gagal, tetap gunakan payload yang sudah dimigrasikan.
    console.warn("[Firestore] Payload compression skipped:", error);
    return payloadToPersist;
  }
}

function containsLocalMediaReference(value: any): boolean {
  if (typeof value === "string") {
    return value.includes("au-local-media://");
  }

  if (Array.isArray(value)) {
    return value.some(containsLocalMediaReference);
  }

  if (!value || typeof value !== "object") {
    return false;
  }

  return Object.values(value).some(containsLocalMediaReference);
}

function stripUnmigratedLocalMedia(value: any): any {
  if (typeof value === "string") {
    if (value.startsWith("au-local-media://")) return "";
    return value.replace(/au-local-media:\/\/[^)'"\s]+/g, "");
  }
  if (Array.isArray(value)) return value.map(stripUnmigratedLocalMedia);
  if (!value || typeof value !== "object") return value;
  const result: Record<string, unknown> = {};
  for (const [key, nested] of Object.entries(value)) {
    result[key] = stripUnmigratedLocalMedia(nested);
  }
  return result;
}

async function migrateLocalMediaDeep(
  value: any,
  uid: string,
  cache = new Map<string, string>(),
): Promise<any> {
  if (typeof value === "string") {
    const trimmed = value.trim();

    // 1. Auto-uplink Base64 Data URL ke Cloudflare R2
    if (trimmed.startsWith("data:image/")) {
      if (!cache.has(trimmed)) {
        try {
          const cloudRef = await uploadDataUrlToCloudMedia(uid, trimmed);
          cache.set(trimmed, cloudRef);
        } catch (err) {
          console.warn(
            "[CloudMedia] Base64 upload to R2 during save notice:",
            err,
          );
          cache.set(trimmed, trimmed);
        }
      }
      return cache.get(trimmed) || trimmed;
    }

    // 2. Auto-uplink referensi lokal IndexedDB ke Cloudflare R2
    const refs = value.match(/au-local-media:\/\/[^)'"\s]+/g) || [];
    let migrated = value;
    for (const ref of refs) {
      if (!cache.has(ref)) {
        try {
          const cloudRef = await migrateLocalImageReference(ref, uid);
          cache.set(ref, cloudRef);
        } catch (err) {
          console.warn("[CloudMedia] Local media migration notice:", err);
          cache.set(ref, ref);
        }
      }
      migrated = migrated.split(ref).join(cache.get(ref) || ref);
    }
    return migrated;
  }
  if (Array.isArray(value))
    return Promise.all(
      value.map((item) => migrateLocalMediaDeep(item, uid, cache)),
    );
  if (!value || typeof value !== "object") return value;
  const result: Record<string, unknown> = {};
  for (const [key, nested] of Object.entries(value))
    result[key] = await migrateLocalMediaDeep(nested, uid, cache);
  return result;
}

// Fast fingerprint generator to detect data changes
function computeFingerprint(data: any): string {
  try {
    const str = JSON.stringify(data);
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = (hash << 5) - hash + str.charCodeAt(i);
      hash |= 0;
    }
    return `${str.length}_${hash}`;
  } catch {
    return String(Math.random());
  }
}

function getRootWorkspaceComparable(workspaceData: any): any {
  return {
    lastActiveTab: workspaceData?.lastActiveTab || "twitter",
    lastActiveCategory: workspaceData?.lastActiveCategory || "social-feed",
    preferences: workspaceData?.preferences || {},
    activeFolderIds: workspaceData?.activeFolderIds || {},
    userAssets: workspaceData?.userAssets || {},
  };
}

function getFolderComparable(
  folder: any,
  tabKey: string,
  fallbackOrder: number,
): any {
  return removeUndefinedDeep({
    id: folder?.id || "",
    name: folder?.name || `Folder ${fallbackOrder}`,
    data: folder?.data || folder?.profileData || null,
    order: typeof folder?.order === "number" ? folder.order : fallbackOrder,
    parentId: typeof folder?.parentId === "string" && folder.parentId ? folder.parentId : undefined,
    isSubFolder: typeof folder?.isSubFolder === "boolean" ? folder.isSubFolder : undefined,
    tabKey,
  });
}

// Cache of saved document fingerprints to enable differential writes (reduces writes by >90%)
const savedTabFingerprints = new Map<string, string>();
const savedFolderFingerprints = new Map<string, string>();
const savedWorkspaceFingerprints = new Map<string, string>();
let savedRootFingerprint = "";

export function clearWorkspaceFingerprintCache(): void {
  savedTabFingerprints.clear();
  savedFolderFingerprints.clear();
  savedWorkspaceFingerprints.clear();
  savedRootFingerprint = "";
}

// ---------------------------------------------------------------------------
// Firestore Free Daily Quota Circuit Breaker
// Prevents continuous write retries and backoff loops when quota is exceeded
// ---------------------------------------------------------------------------
const QUOTA_EXHAUSTED_KEY = "autoolkit_firestore_quota_exhausted_until";

export function isFirestoreQuotaExhaustedError(err: any): boolean {
  if (!err) return false;
  const code =
    typeof err === "object" && err !== null && "code" in err
      ? String(err.code)
      : "";
  const msg = err instanceof Error ? err.message : String(err);
  return (
    code === "resource-exhausted" ||
    msg.includes("resource-exhausted") ||
    msg.includes("Quota limit exceeded") ||
    msg.includes("Free daily write units") ||
    msg.includes("quota metric") ||
    msg.includes("maximum backoff delay")
  );
}

export function isFirestoreQuotaExhausted(): boolean {
  try {
    const raw = sessionStorage.getItem(QUOTA_EXHAUSTED_KEY);
    if (!raw) return false;
    const expiresAt = parseInt(raw, 10);
    if (isNaN(expiresAt) || Date.now() > expiresAt) {
      sessionStorage.removeItem(QUOTA_EXHAUSTED_KEY);
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

const quotaListeners = new Set<(isExhausted: boolean) => void>();

export function onQuotaStatusChange(
  listener: (isExhausted: boolean) => void,
): () => void {
  quotaListeners.add(listener);
  try {
    listener(isFirestoreQuotaExhausted());
  } catch {}
  return () => {
    quotaListeners.delete(listener);
  };
}

function notifyQuotaListeners(isExhausted: boolean) {
  quotaListeners.forEach((listener) => {
    try {
      listener(isExhausted);
    } catch {}
  });
}

export function markFirestoreQuotaExhausted(
  cooldownMinutes: number = 60,
): void {
  try {
    const until = Date.now() + cooldownMinutes * 60 * 1000;
    sessionStorage.setItem(QUOTA_EXHAUSTED_KEY, String(until));
  } catch {}
  notifyQuotaListeners(true);
}

export function resetFirestoreQuotaCircuitBreaker(): void {
  try {
    sessionStorage.removeItem(QUOTA_EXHAUSTED_KEY);
  } catch {}
  notifyQuotaListeners(false);
}

// Canonical helper to derive the stable internal user ID for any normalized buyer email
export function getStableUserIdFromEmail(email: string): string {
  const clean = (email || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "_");
  return clean ? `user_${clean}` : "anonymous_user";
}

export type FirebaseUserIdentity =
  | string
  | { email?: string | null; uid?: string | null };

function getIdentityEmail(userOrKey?: FirebaseUserIdentity | null): string {
  if (typeof userOrKey === "object" && userOrKey?.email)
    return userOrKey.email.trim().toLowerCase();
  if (typeof userOrKey === "string" && userOrKey.includes("@"))
    return userOrKey.trim().toLowerCase();
  const docId = getUserDocumentId(userOrKey);
  if (auth.currentUser?.uid === docId && auth.currentUser.email)
    return auth.currentUser.email.toLowerCase();
  return "";
}

// Canonical helper to resolve a consistent user document ID across all operations
export function getUserDocumentId(
  userOrKey?: string | { email?: string | null; uid?: string | null } | null,
): string {
  if (!userOrKey) {
    if (auth.currentUser?.uid) return auth.currentUser.uid;
    return "anonymous_user";
  }
  if (typeof userOrKey === "object") {
    // Firebase Auth UID is the only canonical /users document ID. This matches Firestore rules.
    if (
      userOrKey.uid &&
      typeof userOrKey.uid === "string" &&
      userOrKey.uid.trim()
    ) {
      return userOrKey.uid.trim();
    }
    if (
      auth.currentUser?.uid &&
      (!userOrKey.email ||
        auth.currentUser.email?.toLowerCase() === userOrKey.email.toLowerCase())
    ) {
      return auth.currentUser.uid;
    }
    // Stable email IDs are retained only for unauthenticated legacy lookup/migration.
    if (
      userOrKey.email &&
      typeof userOrKey.email === "string" &&
      userOrKey.email.includes("@")
    ) {
      return getStableUserIdFromEmail(userOrKey.email);
    }
    return "anonymous_user";
  }
  const strKey = String(userOrKey).trim();
  if (auth.currentUser?.uid) {
    if (
      strKey === auth.currentUser.uid ||
      (auth.currentUser.email &&
        strKey.toLowerCase() === auth.currentUser.email.toLowerCase())
    ) {
      return auth.currentUser.uid;
    }
  }
  if (strKey.includes("@")) {
    return getStableUserIdFromEmail(strKey);
  }
  if (strKey.startsWith("user_")) {
    return strKey;
  }
  return strKey;
}

// In-flight concurrency lock & promise chain queue to guarantee sequential execution without dropping writes
let savePromiseChain: Promise<void> = Promise.resolve();
let isExecutingSave = false;

export async function flushPendingWorkspaceSaves(): Promise<void> {
  // Await completion of all pending saves in the queue
  await savePromiseChain;
}

async function executeSaveUserWorkspace(
  userIdentity: FirebaseUserIdentity,
  workspaceData: any,
): Promise<void> {
  // If quota is exhausted, exit immediately without contacting Firestore
  if (isFirestoreQuotaExhausted()) {
    throw new Error("Firestore quota exhausted; workspace remains pending.");
  }

  const docId = getUserDocumentId(userIdentity);
  const userEmail = getIdentityEmail(userIdentity);
  if (!auth.currentUser?.uid || auth.currentUser.uid !== docId) {
    throw new Error("Workspace owner is no longer signed in.");
  }

  try {
    interface BatchOp {
      ref: any;
      data: any;
    }
    const operations: BatchOp[] = [];

    // 1. Root Workspace Document check (Strictly partitioned metadata only, no bulk tab data)
    const rootComparable = getRootWorkspaceComparable(workspaceData);
    const rootFingerprint = computeFingerprint(rootComparable);

    if (rootFingerprint !== savedRootFingerprint) {
      const rootRef = doc(db, "users", docId);
      const rootPayload = removeUndefinedDeep({
        userId: docId,
        userEmail,
        lastActiveTab: workspaceData.lastActiveTab || "twitter",
        lastActiveCategory: workspaceData.lastActiveCategory || "social-feed",
        preferences: workspaceData.preferences || {},
        activeFolderIds: workspaceData.activeFolderIds || null,
        userAssets: workspaceData.userAssets || null,
        updatedBy: workspaceData.updatedBy || "",
        updatedAt: new Date().toISOString(),
      });
      const safeRootPayload = await sanitizeObjectForFirestore(
        rootPayload,
        500_000,
      );
      operations.push({ ref: rootRef, data: safeRootPayload });
    }

    // 2. Granular Tab Partitions: only write tabs that actually changed!
    const formStates = workspaceData.formStates || {};
    const characters = workspaceData.characters || {};
    const folderStates = workspaceData.folderStates || {};
    const moduleFolders = workspaceData.moduleFolders || {};

    const allTabs = Array.from(
      new Set(
        [
          ...Object.keys(formStates),
          ...Object.keys(characters),
          ...Object.keys(moduleFolders),
          workspaceData.lastActiveTab,
        ].filter(Boolean),
      ),
    );

    const pendingFingerprintUpdates: Array<{
      tabKey: string;
      fingerprint: string;
    }> = [];
    const pendingFolderFingerprintUpdates: Array<{
      folderKey: string;
      fingerprint: string;
    }> = [];

    for (const tabKey of allTabs) {
      // Extract isolated folders pertaining to this tab
      const tabFolders: Record<string, any> = {};
      if (folderStates && typeof folderStates === "object") {
        Object.entries(folderStates).forEach(([fKey, fVal]) => {
          if (
            fKey.includes(`_${tabKey}_`) ||
            fKey.startsWith(`folder_${tabKey}_`)
          ) {
            tabFolders[fKey] = fVal;
          }
        });
      }

      const tabFoldersList =
        (workspaceData.moduleFolders && workspaceData.moduleFolders[tabKey]) ||
        characters[tabKey] ||
        [];
      const rawTabDoc = {
        tabKey,
        characters: tabFoldersList,
        folders: tabFoldersList,
        formState: formStates[tabKey] || null,
        folderStates: tabFolders,
      };

      const tabFingerprint = computeFingerprint(rawTabDoc);
      // Skip writing if this tab is identical to what's already saved on Firestore
      if (savedTabFingerprints.get(tabKey) === tabFingerprint) {
        continue;
      }

      const tabRef = doc(db, "users", docId, "tabs", tabKey);
      const docWithMeta = {
        ...rawTabDoc,
        updatedBy: workspaceData.updatedBy || "",
        updatedAt: new Date().toISOString(),
      };

      const safeTabDoc = await sanitizeObjectForFirestore(docWithMeta, 750_000);
      operations.push({ ref: tabRef, data: safeTabDoc });
      pendingFingerprintUpdates.push({ tabKey, fingerprint: tabFingerprint });

      // Persist individual folders directly to /users/{docId}/folders to guarantee atomic redundancy
      for (let idx = 0; idx < tabFoldersList.length; idx++) {
        const folder = tabFoldersList[idx];
        if (!folder || !folder.id) continue;
        const cleanFolderId = folder.id;
        const folderComparable = getFolderComparable(
          { ...folder, id: cleanFolderId },
          tabKey,
          idx + 1,
        );
        const folderFingerprint = computeFingerprint(folderComparable);
        const folderFingerprintKey = `${tabKey}_${cleanFolderId}`;
        if (
          savedFolderFingerprints.get(folderFingerprintKey) ===
          folderFingerprint
        ) {
          continue;
        }
        const folderDocRef = doc(
          db,
          "users",
          docId,
          "folders",
          `${tabKey}_${cleanFolderId}`,
        );
        const folderPayload = removeUndefinedDeep({
          ...folderComparable,
          tabKey,
          userId: docId,
          userEmail,
          updatedAt: folder.updatedAt || new Date().toISOString(),
        });
        const safeFolderPayload = await sanitizeObjectForFirestore(
          folderPayload,
          400_000,
        );
        operations.push({ ref: folderDocRef, data: safeFolderPayload });
        pendingFolderFingerprintUpdates.push({
          folderKey: folderFingerprintKey,
          fingerprint: folderFingerprint,
        });
      }
    }

    // If nothing changed, return immediately with zero writes
    if (operations.length === 0) {
      return;
    }

    // Helper to commit operations with fresh WriteBatch instances (never reusing committed batches)
    const commitOperations = async (ops: BatchOp[]): Promise<void> => {
      const CHUNK_SIZE = 400; // Well below Firestore's 500 operation limit
      for (let i = 0; i < ops.length; i += CHUNK_SIZE) {
        const chunk = ops.slice(i, i + CHUNK_SIZE);
        const b = writeBatch(db);
        for (const op of chunk) {
          b.set(op.ref, op.data, { merge: true });
        }
        await b.commit();
      }
    };

    try {
      await commitOperations(operations);
    } catch (firstErr: any) {
      const errMsg =
        firstErr instanceof Error ? firstErr.message : String(firstErr);
      if (
        errMsg.includes("Missing or insufficient permissions") ||
        errMsg.includes("permission-denied") ||
        errMsg.includes("unavailable")
      ) {
        // Wait 1.5 seconds and retry once with a fresh WriteBatch instance
        await new Promise((resolve) => setTimeout(resolve, 1500));
        await commitOperations(operations);
      } else {
        throw firstErr;
      }
    }

    // Successfully committed: update fingerprints
    savedRootFingerprint = rootFingerprint;
    pendingFingerprintUpdates.forEach(({ tabKey, fingerprint }) => {
      savedTabFingerprints.set(tabKey, fingerprint);
    });
    pendingFolderFingerprintUpdates.forEach(({ folderKey, fingerprint }) => {
      savedFolderFingerprints.set(folderKey, fingerprint);
    });
  } catch (error) {
    if (isFirestoreQuotaExhaustedError(error)) {
      markFirestoreQuotaExhausted();
      console.warn(
        "Daily Firestore write quota reached. Cloud sync is safely paused; changes remain completely preserved in local storage.",
      );
      throw error;
    }

    handleFirestoreError(error, OperationType.UPDATE, `users/${docId}`);
    console.warn("Could not save workspace to Firestore:", error);
    throw error;
  }
}

function getWorkspaceSaveFingerprint(workspaceData: any): string {
  const comparable = {
    ...getRootWorkspaceComparable(workspaceData),
    formStates: workspaceData?.formStates || {},
    moduleFolders: workspaceData?.moduleFolders || {},
  };
  return computeFingerprint(comparable);
}

const getWorkspaceResetKey = (ownerId: string) =>
  `au_workspace_reset_pending_${ownerId}`;

export function markWorkspaceResetPending(
  userIdentity: FirebaseUserIdentity,
): void {
  localStorage.setItem(
    getWorkspaceResetKey(getUserDocumentId(userIdentity)),
    crypto.randomUUID(),
  );
}

// Persist complete user workspace partitioned across subcollections using a promise queue to prevent race conditions
export async function saveUserWorkspaceToFirestore(
  userIdentity: FirebaseUserIdentity,
  workspaceData: any,
): Promise<void> {
  if (!userIdentity || getUserDocumentId(userIdentity) === "anonymous_user")
    return;

  // Circuit breaker: do not invoke Firestore if daily free quota limit is currently exhausted
  if (isFirestoreQuotaExhausted()) {
    throw new Error("Firestore quota exhausted; workspace remains pending.");
  }

  const ownerId = getUserDocumentId(userIdentity);
  const resetRevision = localStorage.getItem(getWorkspaceResetKey(ownerId));
  // Each caller waits for its own immutable snapshot, including duplicate calls.
  const snapshot = JSON.parse(JSON.stringify(workspaceData));
  const workspaceFingerprint = getWorkspaceSaveFingerprint(snapshot);

  const queuedSave = savePromiseChain.then(async () => {
    // Capture reset intent when queued: an older autosave must never consume
    // a reset requested after it. Failed resets remain retryable after reload.
    const shouldReset = Boolean(
      resetRevision &&
      localStorage.getItem(getWorkspaceResetKey(ownerId)) === resetRevision,
    );
    if (
      !shouldReset &&
      savedWorkspaceFingerprints.get(ownerId) === workspaceFingerprint
    )
      return;
    isExecutingSave = true;
    try {
      if (shouldReset) {
        if (auth.currentUser?.uid !== ownerId)
          throw new Error("Workspace owner is no longer signed in.");
        await clearAllFirebaseData(userIdentity);
        clearWorkspaceFingerprintCache();
      }
      await executeSaveUserWorkspace(userIdentity, snapshot);
      savedWorkspaceFingerprints.set(ownerId, workspaceFingerprint);
      if (
        shouldReset &&
        localStorage.getItem(getWorkspaceResetKey(ownerId)) === resetRevision
      ) {
        localStorage.removeItem(getWorkspaceResetKey(ownerId));
      }
    } finally {
      isExecutingSave = false;
    }
  });

  // Keep the internal queue usable after a failed write, while returning the real
  // operation promise so callers do not mark unsaved local data as synchronized.
  savePromiseChain = queuedSave.catch((err) => {
    console.warn("saveUserWorkspaceToFirestore chain notice:", err);
    isExecutingSave = false;
  });

  return queuedSave;
}

// Subscribe to real-time changes of the user workspace for multi-device sync
export function subscribeUserWorkspaceFromFirestore(
  userOrKey: string | { email?: string | null; uid?: string | null } | null,
  onData: (data: any) => void,
  onError?: (error: any) => void,
): () => void {
  if (!userOrKey) return () => {};
  const docId = getUserDocumentId(userOrKey);

  let currentRootData: any = null;
  const currentTabsData: Record<string, any> = {};
  const currentFoldersData: Record<string, any> = {};
  let hasReceivedTabsSnapshot = false;
  let hasReceivedRootSnapshot = false;
  let rootExists = false;
  let rootFromCache = true;
  let tabsFromCache = true;

  const getUpdatedAtMs = (value: any): number => {
    const parsed = value ? new Date(value).getTime() : 0;
    return Number.isFinite(parsed) ? parsed : 0;
  };

  const emitComposite = () => {
    // Folder snapshots can arrive before tabs. Wait for the authoritative tab membership
    // snapshot so redundant/stale folder docs never flash back into application state.
    if (!hasReceivedRootSnapshot || !hasReceivedTabsSnapshot) return;
    const composite: any = {
      ...currentRootData,
      formStates: { ...(currentRootData.formStates || {}) },
      characters: { ...(currentRootData.characters || {}) },
      folderStates: { ...(currentRootData.folderStates || {}) },
      moduleFolders: { ...(currentRootData.moduleFolders || {}) },
    };

    Object.entries(currentTabsData).forEach(([tabKey, tData]) => {
      if (tData.formState) {
        composite.formStates[tabKey] = tData.formState;
      }
      const tabFolders = Array.isArray(tData.folders)
        ? tData.folders
        : Array.isArray(tData.characters)
          ? tData.characters
          : null;

      if (tabFolders) {
        // A tab document is the authoritative folder membership list. Replacing instead of
        // union-merging prevents deleted redundant folder documents from resurrecting.
        composite.moduleFolders[tabKey] = tabFolders.map((f: any) => ({
          ...f,
        }));
      }
      if (tData.folderStates && typeof tData.folderStates === "object") {
        Object.assign(composite.folderStates, tData.folderStates);
      }
      if (
        getUpdatedAtMs(tData.updatedAt) > getUpdatedAtMs(composite.updatedAt)
      ) {
        composite.updatedAt = tData.updatedAt;
        if (tData.updatedBy) {
          composite.updatedBy = tData.updatedBy;
        }
      }
    });

    // Merge individual folder docs from /users/{docId}/folders
    Object.values(currentFoldersData).forEach((fDoc: any) => {
      const tabKey = fDoc.tabKey || fDoc.platform || fDoc.subFeature;
      if (!tabKey) return;
      if (!composite.moduleFolders[tabKey]) {
        composite.moduleFolders[tabKey] = [];
      }
      const rawId = fDoc.id || "";
      let cleanId = rawId;
      if (cleanId.includes("_") && cleanId.startsWith(`${tabKey}_`)) {
        cleanId = cleanId.slice(`${tabKey}_`.length);
      }
      const tabData = currentTabsData[tabKey];
      const authoritativeTabFolders = tabData
        ? Array.isArray(tabData.characters)
          ? tabData.characters
          : Array.isArray(tabData.folders)
            ? tabData.folders
            : null
        : null;
      if (
        authoritativeTabFolders &&
        !authoritativeTabFolders.some((item: any) => item?.id === cleanId)
      ) {
        return;
      }
      const existingIdx = composite.moduleFolders[tabKey].findIndex(
        (item: any) => item.id === cleanId,
      );
      if (existingIdx !== -1) {
        const existing = composite.moduleFolders[tabKey][existingIdx];
        if (getUpdatedAtMs(fDoc.updatedAt) < getUpdatedAtMs(existing.updatedAt))
          return;
        composite.moduleFolders[tabKey][existingIdx] = {
          ...existing,
          name: fDoc.name || existing.name,
          data: fDoc.data || existing.data,
          order: typeof fDoc.order === "number" ? fDoc.order : existing.order,
          ...(typeof fDoc.parentId === "string" && fDoc.parentId
            ? { parentId: fDoc.parentId }
            : {}),
          ...(typeof fDoc.isSubFolder === "boolean"
            ? { isSubFolder: fDoc.isSubFolder }
            : {}),
          updatedAt: fDoc.updatedAt || existing.updatedAt,
        };
      } else {
        composite.moduleFolders[tabKey].push({
          id: cleanId,
          name:
            fDoc.name || `Folder ${composite.moduleFolders[tabKey].length + 1}`,
          data: fDoc.data || null,
          order:
            typeof fDoc.order === "number"
              ? fDoc.order
              : composite.moduleFolders[tabKey].length,
          ...(typeof fDoc.parentId === "string" && fDoc.parentId
            ? { parentId: fDoc.parentId }
            : {}),
          ...(typeof fDoc.isSubFolder === "boolean"
            ? { isSubFolder: fDoc.isSubFolder }
            : {}),
          updatedAt: fDoc.updatedAt || null,
        });
      }
    });

    // Sort folders deterministically
    Object.keys(composite.moduleFolders).forEach((tab) => {
      const list = composite.moduleFolders[tab];
      if (Array.isArray(list)) {
        list.sort((a: any, b: any) => {
          if (typeof a.order === "number" && typeof b.order === "number") {
            return a.order - b.order;
          }
          const numA = parseInt(
            String(a.id || a.name || "").replace(/\D+/g, "") || "0",
            10,
          );
          const numB = parseInt(
            String(b.id || b.name || "").replace(/\D+/g, "") || "0",
            10,
          );
          if (numA !== numB) return numA - numB;
          return String(a.id).localeCompare(String(b.id));
        });
      }
      composite.characters[tab] = composite.moduleFolders[tab];
    });

    const hasLoadedData = rootExists || Object.keys(currentTabsData).length > 0;
    onData({
      ...composite,
      status: hasLoadedData ? "loaded" : "new_user",
      hasLoadedData,
      isNewUser: !hasLoadedData,
      fromCache: rootFromCache || tabsFromCache,
      needsRecovery:
        Object.keys(currentTabsData).length === 0 ||
        Object.values(currentTabsData).some(
          (data) =>
            !Array.isArray(data.folders) && !Array.isArray(data.characters),
        ),
    });
  };

  const unsubRoot = onSnapshot(
    doc(db, "users", docId),
    { includeMetadataChanges: true },
    (snap) => {
      // Ignore local writes that have not yet reached the server
      if (snap.metadata.hasPendingWrites) return;
      hasReceivedRootSnapshot = true;
      rootExists = snap.exists();
      rootFromCache = snap.metadata.fromCache;
      if (snap.exists()) {
        currentRootData = snap.data();
        if (
          !snap.metadata.fromCache &&
          !isExecutingSave &&
          auth.currentUser?.uid === docId
        ) {
          savedRootFingerprint = computeFingerprint({
            lastActiveTab: currentRootData.lastActiveTab || "twitter",
            lastActiveCategory:
              currentRootData.lastActiveCategory || "social-feed",
            preferences: currentRootData.preferences || {},
            activeFolderIds: currentRootData.activeFolderIds || {},
            userAssets: currentRootData.userAssets || {},
          });
          savedWorkspaceFingerprints.delete(docId);
        }
      } else {
        currentRootData = {};
      }
      emitComposite();
    },
    (err) => {
      handleFirestoreError(err, OperationType.READ, `users/${docId}`);
      if (onError) onError(err);
    },
  );

  const unsubTabs = onSnapshot(
    collection(db, "users", docId, "tabs"),
    { includeMetadataChanges: true },
    (snap) => {
      // Ignore local writes that have not yet reached the server
      if (snap.metadata.hasPendingWrites) return;
      tabsFromCache = snap.metadata.fromCache;
      snap.docChanges({ includeMetadataChanges: true }).forEach((change) => {
        if (change.doc.metadata.hasPendingWrites) return;
        const tabKey = change.doc.id;
        if (change.type === "removed") {
          delete currentTabsData[tabKey];
        } else {
          currentTabsData[tabKey] = change.doc.data();
        }
        // Only server-confirmed data can become the baseline for differential writes.
        // A local batch acknowledgement must not replace fingerprints mid-save.
        if (
          !snap.metadata.fromCache &&
          !isExecutingSave &&
          auth.currentUser?.uid === docId
        ) {
          savedWorkspaceFingerprints.delete(docId);
          if (change.type === "removed") {
            savedTabFingerprints.delete(tabKey);
            for (const key of savedFolderFingerprints.keys()) {
              if (key.startsWith(`${tabKey}_`))
                savedFolderFingerprints.delete(key);
            }
          } else {
            const data = currentTabsData[tabKey];
            savedTabFingerprints.set(
              tabKey,
              computeFingerprint({
                tabKey,
                characters: data.characters || [],
                folders: data.folders || [],
                formState: data.formState || null,
                folderStates: data.folderStates || {},
              }),
            );
            const folders = data.folders || data.characters || [];
            folders.forEach((folder: any, index: number) => {
              if (!folder?.id) return;
              savedFolderFingerprints.set(
                `${tabKey}_${folder.id}`,
                computeFingerprint(
                  removeUndefinedDeep({
                    id: folder.id,
                    name: folder.name || `Folder ${index + 1}`,
                    data: folder.data || null,
                    order:
                      typeof folder.order === "number"
                        ? folder.order
                        : index + 1,
                    tabKey,
                  }),
                ),
              );
            });
          }
        }
      });
      hasReceivedTabsSnapshot = true;
      emitComposite();
    },
    (err) => {
      handleFirestoreError(err, OperationType.LIST, `users/${docId}/tabs`);
      if (onError) onError(err);
    },
  );

  return () => {
    unsubRoot();
    unsubTabs();
  };
}

// Retrieve complete user workspace by aggregating root metadata and partitioned tabs
export async function loadUserWorkspaceFromFirestore(
  userOrKey: string | { email?: string | null; uid?: string | null } | null,
): Promise<any | null> {
  if (!userOrKey) return null;
  const docId = getUserDocumentId(userOrKey);

  try {
    // 1. Primary: load from user-isolated path /users/{docId} with transient retry guard
    let rootRef = doc(db, "users", docId);
    let rootSnap: any;
    try {
      rootSnap = await getDoc(rootRef);
    } catch (primaryErr: any) {
      const errMsg =
        primaryErr instanceof Error ? primaryErr.message : String(primaryErr);
      if (
        errMsg.includes("Missing or insufficient permissions") ||
        errMsg.includes("permission-denied") ||
        errMsg.includes("unavailable")
      ) {
        await new Promise((resolve) => setTimeout(resolve, 1500));
        rootSnap = await getDoc(rootRef);
      } else {
        throw primaryErr;
      }
    }
    let isLegacyPath = false;

    // Seamless backward compatibility: if not in /users/{docId}, check legacy /workspaces/{docId}
    if (!rootSnap.exists()) {
      try {
        const legacyRef = doc(db, "workspaces", docId);
        const legacySnap = await getDoc(legacyRef);
        if (legacySnap.exists()) {
          rootRef = legacyRef;
          rootSnap = legacySnap;
          isLegacyPath = true;
        }
      } catch {
        // Ignore legacy workspaces access errors
      }
    }

    // Seamless backward compatibility: check alternative candidate IDs (UID, stable email ID, sanitized email)
    if (!rootSnap.exists()) {
      const email =
        typeof userOrKey === "string" && userOrKey.includes("@")
          ? userOrKey
          : typeof userOrKey === "object" && userOrKey?.email
            ? userOrKey.email
            : auth.currentUser?.email;
      const uid =
        typeof userOrKey === "object" && userOrKey?.uid
          ? userOrKey.uid
          : auth.currentUser?.uid;

      const candidateIds: string[] = [];
      if (uid && uid !== docId) candidateIds.push(uid);
      if (email) {
        const stableId = getStableUserIdFromEmail(email);
        const cleanId = sanitizeUserKey(email);
        if (stableId !== docId && !candidateIds.includes(stableId))
          candidateIds.push(stableId);
        if (cleanId !== docId && !candidateIds.includes(cleanId))
          candidateIds.push(cleanId);
      }

      for (const candId of candidateIds) {
        if (rootSnap.exists()) break;
        try {
          const candUsersRef = doc(db, "users", candId);
          // A missing legacy users document may be denied; still check its
          // independently owner-protected workspaces counterpart.
          const candUsersSnap = await getDoc(candUsersRef).catch(() => null);
          if (candUsersSnap?.exists()) {
            rootRef = candUsersRef;
            rootSnap = candUsersSnap;
            break;
          }
          const candWorkspacesRef = doc(db, "workspaces", candId);
          const candWorkspacesSnap = await getDoc(candWorkspacesRef);
          if (candWorkspacesSnap.exists()) {
            rootRef = candWorkspacesRef;
            rootSnap = candWorkspacesSnap;
            isLegacyPath = true;
            break;
          }
        } catch {
          // Ignore fallback lookup errors
        }
      }
    }

    const rootData = rootSnap.exists() ? rootSnap.data() : {};

    // Reconstruct composite workspace payload expected by application
    const composite: any = {
      ...rootData,
      formStates: { ...(rootData.formStates || {}) },
      characters: { ...(rootData.characters || {}) },
      folderStates: { ...(rootData.folderStates || {}) },
      moduleFolders: { ...(rootData.moduleFolders || {}) },
      activeFolderIds: { ...(rootData.activeFolderIds || {}) },
    };

    let hasLoadedData = rootSnap.exists();
    const authoritativeFolderTabs = new Set<string>();
    let needsFolderRecovery = true;

    // Hydrate tab partitions from user subcollection
    try {
      const tabsCol = isLegacyPath
        ? collection(db, "workspaces", rootRef.id, "tabs")
        : collection(db, "users", rootRef.id, "tabs");
      const tabsSnap = await getDocs(tabsCol);
      needsFolderRecovery = tabsSnap.empty;

      if (!tabsSnap.empty) {
        hasLoadedData = true;
      }

      tabsSnap.forEach((docSnap) => {
        const tabData = docSnap.data();
        if (
          !Array.isArray(tabData.folders) &&
          !Array.isArray(tabData.characters)
        )
          needsFolderRecovery = true;
        const tabKey = tabData.tabKey || docSnap.id;

        if (tabData.formState) {
          composite.formStates[tabKey] = tabData.formState;
        }
        const tabFolders = Array.isArray(tabData.folders)
          ? tabData.folders
          : Array.isArray(tabData.characters)
            ? tabData.characters
            : null;

        if (tabFolders) {
          authoritativeFolderTabs.add(tabKey);
          composite.characters[tabKey] = tabFolders;
          composite.moduleFolders[tabKey] = tabFolders;
          tabFolders.forEach((folder: any, idx: number) => {
            if (!folder?.id) return;
            savedFolderFingerprints.set(
              `${tabKey}_${folder.id}`,
              computeFingerprint(getFolderComparable(folder, tabKey, idx + 1)),
            );
          });
        }
        if (tabData.folderStates && typeof tabData.folderStates === "object") {
          Object.assign(composite.folderStates, tabData.folderStates);
        }
        const tabUpdatedAt = tabData.updatedAt
          ? new Date(tabData.updatedAt).getTime()
          : 0;
        const compositeUpdatedAt = composite.updatedAt
          ? new Date(composite.updatedAt).getTime()
          : 0;
        if (tabUpdatedAt > compositeUpdatedAt) {
          composite.updatedAt = tabData.updatedAt;
        }

        // Pre-populate fingerprint cache so unchanged tabs are NOT written back unnecessarily
        const rawTabDoc = {
          tabKey,
          characters: tabFolders || [],
          folders: tabFolders || [],
          formState: tabData.formState || null,
          folderStates: tabData.folderStates || {},
        };
        savedTabFingerprints.set(tabKey, computeFingerprint(rawTabDoc));
      });

      // Pre-populate root fingerprint cache
      const rootComparable = getRootWorkspaceComparable(rootData);
      savedRootFingerprint = computeFingerprint(rootComparable);
    } catch (tabsErr) {
      console.warn("Could not load workspace tabs:", tabsErr);
      throw tabsErr;
    }

    // Hydrate user-isolated folders from `/users/{docId}/folders`
    try {
      const userFolders = needsFolderRecovery
        ? await loadFoldersFromFirestore(docId)
        : [];
      if (userFolders && userFolders.length > 0) {
        hasLoadedData = true;
        userFolders.forEach((fDoc) => {
          const tab = fDoc.tabKey || fDoc.platform || fDoc.subFeature;
          if (tab) {
            const fallbackOrder =
              typeof fDoc.order === "number" ? fDoc.order : 1;
            savedFolderFingerprints.set(
              `${tab}_${fDoc.id}`,
              computeFingerprint(getFolderComparable(fDoc, tab, fallbackOrder)),
            );
            if (!composite.moduleFolders[tab]) {
              composite.moduleFolders[tab] = [];
            }
            const existingIdx = composite.moduleFolders[tab].findIndex(
              (existing: any) => existing.id === fDoc.id,
            );
            if (existingIdx !== -1) {
              const existing = composite.moduleFolders[tab][existingIdx];
              const existingUpdatedAt = existing.updatedAt
                ? new Date(existing.updatedAt).getTime()
                : 0;
              const folderDocUpdatedAt = fDoc.updatedAt
                ? new Date(fDoc.updatedAt).getTime()
                : 0;
              if (folderDocUpdatedAt < existingUpdatedAt) return;
              composite.moduleFolders[tab][existingIdx] = {
                ...existing,
                name: fDoc.name || existing.name,
                data: fDoc.data || existing.data,
                order:
                  typeof fDoc.order === "number" ? fDoc.order : existing.order,
                updatedAt: fDoc.updatedAt || existing.updatedAt,
              };
            } else if (!authoritativeFolderTabs.has(tab)) {
              composite.moduleFolders[tab].push({
                id: fDoc.id,
                name:
                  fDoc.name ||
                  `Folder ${composite.moduleFolders[tab].length + 1}`,
                data: fDoc.data || fDoc.profileData || null,
                order:
                  typeof fDoc.order === "number"
                    ? fDoc.order
                    : composite.moduleFolders[tab].length,
                updatedAt: fDoc.updatedAt || null,
              });
            }
          }
        });
      }
    } catch (fErr) {
      console.warn("Could not load workspace folders:", fErr);
      throw fErr;
    }

    // If new user with zero prior documents, return clean new_user marker
    if (!hasLoadedData) {
      return {
        status: "new_user",
        isNewUser: true,
        moduleFolders: null,
      };
    }

    // Sort each tab's folders numerically by order/index/id to ensure Folder 1, 2, 3, 4, 5 display in correct sequence
    Object.keys(composite.moduleFolders).forEach((tab) => {
      const list = composite.moduleFolders[tab];
      if (Array.isArray(list)) {
        list.sort((a: any, b: any) => {
          if (typeof a.order === "number" && typeof b.order === "number") {
            return a.order - b.order;
          }
          const numA = parseInt(
            String(a.id || a.name || "").replace(/\D+/g, "") || "0",
            10,
          );
          const numB = parseInt(
            String(b.id || b.name || "").replace(/\D+/g, "") || "0",
            10,
          );
          if (numA !== numB) return numA - numB;
          return String(a.id).localeCompare(String(b.id));
        });
      }
      composite.characters[tab] = composite.moduleFolders[tab];
    });

    // Seamless one-time data migration:
    // If data was loaded from a legacy path or legacy email doc ID, migrate it to canonical /users/{canonicalUid}
    const canonicalUid =
      auth.currentUser?.uid ||
      (typeof userOrKey === "object" ? userOrKey?.uid : null);
    if (
      hasLoadedData &&
      canonicalUid &&
      (isLegacyPath || rootRef.id !== canonicalUid)
    ) {
      console.log(
        `[Migration] Migrating legacy user data from ${rootRef.path} to canonical /users/${canonicalUid}`,
      );
      try {
        await executeSaveUserWorkspace(
          { uid: canonicalUid, email: auth.currentUser?.email || null },
          composite,
        );
      } catch (migErr) {
        console.warn(
          "[Migration] Automatic workspace migration notice:",
          migErr,
        );
      }
    }

    return {
      ...composite,
      status: "loaded",
      isLoaded: true,
      hasLoadedData: true,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `users/${docId}`);
    console.warn("Could not load workspace from Firestore:", error);
    return {
      status: "error",
      isError: true,
      error,
      hasLoadedData: false,
    };
  }
}

// Sync character folders to user's private subcollection in Firestore
export async function syncFolderToFirestore(
  folderId: string,
  folderData: any,
  userEmailOrId?: FirebaseUserIdentity,
  tabKey?: string,
): Promise<void> {
  const cleanUser = getUserDocumentId(userEmailOrId || "");
  if (!cleanUser || cleanUser === "anonymous_user") {
    // Unauthenticated/anonymous: do not write to shared global collection
    return;
  }
  if (auth.currentUser?.uid !== cleanUser) return;

  try {
    const cleanFolderId = folderId || `folder_${Date.now()}`;
    const compositeDocId = tabKey
      ? `${tabKey}_${cleanFolderId}`
      : cleanFolderId;
    const payload = removeUndefinedDeep({
      ...folderData,
      id: cleanFolderId,
      name: folderData.name || "Folder",
      order: typeof folderData.order === "number" ? folderData.order : null,
      tabKey: tabKey || "",
      userId: cleanUser,
      userEmail: getIdentityEmail(userEmailOrId),
      updatedAt: new Date().toISOString(),
    });
    const safePayload = await sanitizeObjectForFirestore(payload, 750_000);
    // Strict Account-Level Isolation: write directly into users/{userId}/folders/{tabKey}_{folderId}
    try {
      await setDoc(
        doc(db, "users", cleanUser, "folders", compositeDocId),
        safePayload,
        { merge: true },
      );
    } catch (firstErr: any) {
      const errMsg =
        firstErr instanceof Error ? firstErr.message : String(firstErr);
      if (
        errMsg.includes("Missing or insufficient permissions") ||
        errMsg.includes("permission-denied")
      ) {
        await new Promise((resolve) => setTimeout(resolve, 1500));
        await setDoc(
          doc(db, "users", cleanUser, "folders", compositeDocId),
          safePayload,
          { merge: true },
        );
      } else {
        throw firstErr;
      }
    }
    savedFolderFingerprints.set(
      compositeDocId,
      computeFingerprint(
        getFolderComparable(
          {
            ...folderData,
            id: cleanFolderId,
            name: folderData.name || "Folder",
          },
          tabKey || "",
          typeof folderData.order === "number" ? folderData.order : 1,
        ),
      ),
    );
  } catch (error) {
    handleFirestoreError(
      error,
      OperationType.UPDATE,
      `users/${cleanUser}/folders/${folderId}`,
    );

    throw error;
  }
}

// Delete a folder permanently from user's private subcollection in Firestore
export async function deleteFolderFromFirestore(
  folderId: string,
  userEmailOrId?: FirebaseUserIdentity,
  tabKey?: string,
): Promise<void> {
  const cleanUser = getUserDocumentId(userEmailOrId || "");
  if (!cleanUser || cleanUser === "anonymous_user") {
    return;
  }
  if (auth.currentUser?.uid !== cleanUser) return;

  try {
    const compositeDocId = tabKey ? `${tabKey}_${folderId}` : folderId;
    await deleteDoc(doc(db, "users", cleanUser, "folders", compositeDocId));
    if (tabKey) {
      await deleteDoc(doc(db, "users", cleanUser, "folders", folderId)).catch(
        () => {},
      );
    }
  } catch (error) {
    handleFirestoreError(
      error,
      OperationType.DELETE,
      `users/${cleanUser}/folders/${folderId}`,
    );
  }
}

// Load folders strictly from authenticated user's private subcollection
export async function loadFoldersFromFirestore(
  userId?: FirebaseUserIdentity,
): Promise<any[]> {
  const cleanUser = getUserDocumentId(userId || "");
  if (!cleanUser || cleanUser === "anonymous_user") {
    // Strict Account Isolation: anonymous or unauthenticated users get a clean empty list
    return [];
  }
  if (auth.currentUser?.uid !== cleanUser) return [];

  try {
    // Strict Account-Level Isolation: read strictly from users/{userId}/folders
    const foldersCol = collection(db, "users", cleanUser, "folders");
    const snapshot = await getDocs(foldersCol);
    const results: any[] = [];
    snapshot.forEach((docSnap) => {
      const data = docSnap.data();
      const rawId = data.id || docSnap.id;
      let cleanId = data.id || rawId;
      if (data.tabKey && cleanId.startsWith(`${data.tabKey}_`)) {
        cleanId = cleanId.slice(`${data.tabKey}_`.length);
      } else if (data.tabKey && rawId.startsWith(`${data.tabKey}_`)) {
        cleanId = rawId.slice(`${data.tabKey}_`.length);
      }
      results.push({ ...data, id: cleanId });
    });
    return results;
  } catch (error) {
    handleFirestoreError(
      error,
      OperationType.LIST,
      `users/${cleanUser}/folders`,
    );
    throw error;
  }
}

// Validate Firestore Connection on boot
export async function testFirestoreConnection(): Promise<boolean> {
  try {
    await getDocFromServer(doc(db, "test", "health_check"));
    return true;
  } catch (error) {
    if (
      error instanceof Error &&
      error.message.includes("the client is offline")
    ) {
      console.warn("Firestore client is offline. Local state fallback active.");
    }
    return false;
  }
}

// Clear user folders or tab data strictly for this account
export async function clearAllFirebaseData(
  userId?: FirebaseUserIdentity,
): Promise<void> {
  const cleanUser = getUserDocumentId(userId || "");
  if (!cleanUser || cleanUser === "anonymous_user") {
    return;
  }
  if (auth.currentUser?.uid !== cleanUser) return;

  try {
    const foldersCol = collection(db, "users", cleanUser, "folders");
    const snapshot = await getDocs(foldersCol);
    const deletePromises = snapshot.docs.map((d) =>
      deleteDoc(doc(db, "users", cleanUser, "folders", d.id)),
    );
    await Promise.all(deletePromises);
    console.log(`User ${cleanUser} private folders cleared successfully.`);
  } catch (error) {
    console.warn("Could not clear Firebase user collections:", error);
    throw error;
  }
}

// Global Firestore Error Handler
export enum OperationType {
  CREATE = "create",
  READ = "read",
  UPDATE = "update",
  DELETE = "delete",
  LIST = "list",
  GET = "get",
  WRITE = "write",
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null,
): void {
  if (isFirestoreQuotaExhaustedError(error)) {
    markFirestoreQuotaExhausted();
    return;
  }
  const msg = error instanceof Error ? error.message : String(error);
  if (
    msg.includes("resource-exhausted") ||
    msg.includes("maximum backoff delay")
  ) {
    markFirestoreQuotaExhausted();
    return;
  }
  const errInfo: FirestoreErrorInfo = {
    error: msg,
    operationType,
    path,
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
  };
  console.error("Firestore Error: ", JSON.stringify(errInfo));
}
