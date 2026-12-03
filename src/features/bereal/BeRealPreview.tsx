import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BeRealAudience,
  BeRealData,
  BeRealMusicIconType,
  BeRealPipPosition,
  BeRealSavedPost,
} from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import {
  ArrowLeftRight,
  Camera,
  Upload,
  User,
  UserPlus,
  X,
} from 'lucide-react';
import {
  AUDIENCE_LABELS_EN,
  AUDIENCE_LABELS_ID,
  formatHMS,
  readImageFile,
} from './berealHelpers';
import {
  AudienceIcon,
  MusicPillIcon,
  SendStatusIcon,
  SendTriangleIcon,
} from './BeRealIcons';
import { BeRealHeader } from './BeRealHeader';
import { BeRealPopovers } from './BeRealPopovers';
import { BeRealSubmittedSheet } from './BeRealSubmittedSheet';

interface Props {
  data: BeRealData;
  onUpdate?: (data: Partial<BeRealData>) => void;
  onChange?: (data: BeRealData) => void;
  onSavePost?: () => void;
  previewRef?: React.RefObject<HTMLDivElement>;
  isPip?: boolean;
}

export const BeRealPreview: React.FC<Props> = ({
  data,
  onUpdate,
  onChange,
  onSavePost,
  previewRef,
  isPip = false,
}) => {
  const { language } = useLanguage();
  const isId = language === 'id';

  const safeData = data || ({} as BeRealData);
  const isDark = safeData.theme === 'dark';
  const effectiveWidth = Math.max(320, Math.min(430, safeData.cardWidth || 390));

  const localRef = useRef<HTMLDivElement>(null);
  const targetRef = previewRef || localRef;
  const photoBoxRef = useRef<HTMLDivElement>(null);
  const selfieBoxRef = useRef<HTMLDivElement>(null);
  const mainUploadInputRef = useRef<HTMLInputElement>(null);
  const selfieUploadInputRef = useRef<HTMLInputElement>(null);

  const emitChange = (patch: Partial<BeRealData>) => {
    const next = { ...(safeData as BeRealData), ...patch };
    if (onUpdate) onUpdate(patch);
    if (onChange) onChange(next);
  };

  // Visibility & content defaults matching the screenshot
  const showBackButton = safeData.showBackButton ?? true;
  const showLogo = safeData.showLogo ?? true;
  const logoText = safeData.logoText?.trim() || 'BeReal.';
  const showTimer = safeData.showTimer ?? true;
  const timerRunning = safeData.timerRunning ?? true;
  const timerHours = Math.max(0, Math.min(99, safeData.timerHours ?? 1));
  const timerMinutes = Math.max(0, Math.min(59, safeData.timerMinutes ?? 26));
  const timerSeconds = Math.max(0, Math.min(59, safeData.timerSeconds ?? 48));

  const configuredTotalSeconds =
    timerHours * 3600 + timerMinutes * 60 + timerSeconds;
  const [liveRemainingSeconds, setLiveRemainingSeconds] = useState<number>(
    configuredTotalSeconds
  );

  // Sync live countdown whenever user edits timer values in the form/popover
  useEffect(() => {
    setLiveRemainingSeconds(configuredTotalSeconds);
  }, [configuredTotalSeconds]);

  // Dynamic 1-second tick without spamming Firestore writes
  useEffect(() => {
    if (!showTimer || !timerRunning || isPip) return;
    const id = window.setInterval(() => {
      setLiveRemainingSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [showTimer, timerRunning, isPip]);

  const formattedTimer = useMemo(
    () => formatHMS(liveRemainingSeconds),
    [liveRemainingSeconds]
  );

  // Images & Swap state
  const isSwapped = Boolean(safeData.isSwapped);
  const rawMainImg = isSwapped
    ? safeData.secondaryImage || ''
    : safeData.primaryImage || '';
  const rawPipImg = isSwapped
    ? safeData.primaryImage || ''
    : safeData.secondaryImage || '';

  const aspectRatio = safeData.aspectRatio || '3:4';
  const aspectClass =
    aspectRatio === '1:1'
      ? 'aspect-square'
      : aspectRatio === '4:5'
      ? 'aspect-[4/5]'
      : aspectRatio === '9:16'
      ? 'aspect-[9/16]'
      : 'aspect-[3/4]';

  const photoRadius = safeData.photoRadius ?? 24;
  const mainScale = Math.max(1, Math.min(3, safeData.mainImageScale ?? 1));
  const mainPosX = Math.max(0, Math.min(100, safeData.mainImageX ?? 50));
  const mainPosY = Math.max(0, Math.min(100, safeData.mainImageY ?? 50));
  const showClearPhotoButton = safeData.showClearPhotoButton ?? true;

  // Dual Camera PIP (Selfie) settings
  const showSelfie = safeData.showSelfie ?? true;
  const pipPosition: BeRealPipPosition = safeData.pipPosition || 'top-left';
  const pipUseCustomPos = Boolean(safeData.pipUseCustomPos);
  const pipSizePercent = Math.max(18, Math.min(42, safeData.pipSizePercent ?? 29));
  const pipRadius = Math.max(8, Math.min(28, safeData.pipRadius ?? 18));
  const pipBorderWidth = Math.max(1, Math.min(6, safeData.pipBorderWidth ?? 3));
  const selfieScale = Math.max(1, Math.min(3, safeData.secondaryImageScale ?? 1));
  const selfiePosX = Math.max(0, Math.min(100, safeData.secondaryImageX ?? 50));
  const selfiePosY = Math.max(0, Math.min(100, safeData.secondaryImageY ?? 50));

  // Action Bar state
  const showActionBar = safeData.showActionBar ?? true;
  const showAddFriend = safeData.showAddFriend ?? true;
  const addFriendEnabled = safeData.addFriendEnabled ?? true;
  const addFriendLabel = safeData.addFriendLabel?.trim() || '';
  const addedFriends = Array.isArray(safeData.addedFriends)
    ? safeData.addedFriends
    : [];

  const showAudience = safeData.showAudience ?? true;
  const audience: BeRealAudience = safeData.audience || 'my-friends';
  const audienceLabel =
    safeData.audienceLabel?.trim() ||
    (isId ? AUDIENCE_LABELS_ID[audience] : AUDIENCE_LABELS_EN[audience]) ||
    (isId ? 'Teman Saya' : 'My Friends');

  const showFlash = safeData.showFlash ?? true;
  const flashEnabled = Boolean(safeData.flashEnabled);
  const flashText = flashEnabled
    ? safeData.flashLabelOn?.trim() || 'On'
    : safeData.flashLabelOff?.trim() || 'Off';

  const showMusic = safeData.showMusic ?? true;
  const musicSong = safeData.musicSong?.trim() || '';
  const musicArtist = safeData.musicArtist?.trim() || '';
  const musicIconType: BeRealMusicIconType = safeData.musicIconType || 'notes';
  const showMusicLabel = safeData.showMusicLabel ?? true;

  const showSendButton = safeData.showSendButton ?? true;
  const sendButtonText = safeData.sendButtonText?.trim() || 'SEND';

  // Interactive UI states (marked with data-html2canvas-ignore="true")
  const [activePopover, setActivePopover] = useState<
    null | 'timer' | 'add-friend' | 'audience' | 'music'
  >(null);
  const [friendDraft, setFriendDraft] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [showSubmittedSheet, setShowSubmittedSheet] = useState(false);

  // Temporary X-clear confirmation state (does not wipe savedPrimaryImage until confirmed)
  const [pendingPermanentDelete, setPendingPermanentDelete] = useState(false);

  // Drag state for selfie PIP inside main photo bounds
  const [dragPipCoords, setDragPipCoords] = useState<{
    x: number;
    y: number;
  } | null>(null);
  const latestDragPipCoordsRef = useRef<{ x: number; y: number } | null>(null);
  const pipDragStateRef = useRef<{
    pointerId: number;
    startClientX: number;
    startClientY: number;
    startLeftPx: number;
    startTopPx: number;
    photoWidth: number;
    photoHeight: number;
    pipWidth: number;
    pipHeight: number;
    moved: boolean;
  } | null>(null);

  // Drag state for panning main photo position inside its frame
  const mainPanDragRef = useRef<{
    pointerId: number;
    startClientX: number;
    startClientY: number;
    startPosX: number;
    startPosY: number;
    moved: boolean;
  } | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((cur) => (cur === msg ? null : cur));
    }, 2200);
  };

  // Compute clamped selfie coordinates (either preset corner or custom dragged coordinates)
  const getSelfiePositionStyle = (): React.CSSProperties => {
    if (dragPipCoords) {
      return {
        left: `${dragPipCoords.x}%`,
        top: `${dragPipCoords.y}%`,
        width: `${pipSizePercent}%`,
      };
    }

    if (pipUseCustomPos) {
      const clampedX = Math.max(
        2,
        Math.min(98 - pipSizePercent, safeData.pipCustomX ?? 4)
      );
      const clampedY = Math.max(2, Math.min(76, safeData.pipCustomY ?? 4));
      return {
        left: `${clampedX}%`,
        top: `${clampedY}%`,
        width: `${pipSizePercent}%`,
      };
    }

    switch (pipPosition) {
      case 'top-right':
        return {
          top: '3.2%',
          right: '3.8%',
          width: `${pipSizePercent}%`,
        };
      case 'bottom-left':
        return {
          bottom: showActionBar ? '14%' : '3.6%',
          left: '3.8%',
          width: `${pipSizePercent}%`,
        };
      case 'bottom-right':
        return {
          bottom: showActionBar ? '14%' : '3.6%',
          right: '3.8%',
          width: `${pipSizePercent}%`,
        };
      case 'top-left':
      default:
        return {
          top: '3.2%',
          left: '3.8%',
          width: `${pipSizePercent}%`,
        };
    }
  };

  // Clear Main Photo temporarily (retains savedPrimaryImage for restore unless confirmed)
  const handleTempClearMainPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    const currentMain = rawMainImg;
    if (!currentMain) return;
    if (isSwapped) {
      emitChange({
        secondaryImage: '',
        savedPrimaryImage:
          safeData.savedPrimaryImage || safeData.primaryImage || currentMain,
      });
    } else {
      emitChange({
        primaryImage: '',
        savedPrimaryImage: safeData.savedPrimaryImage || currentMain,
      });
    }
    setPendingPermanentDelete(Boolean(safeData.savedPrimaryImage || currentMain));
    setValidationError(null);
  };

  const handleRestoreSavedPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!safeData.savedPrimaryImage) return;
    if (isSwapped) {
      emitChange({ secondaryImage: safeData.savedPrimaryImage });
    } else {
      emitChange({ primaryImage: safeData.savedPrimaryImage });
    }
    setPendingPermanentDelete(false);
    showToast(isId ? 'Foto dipulihkan' : 'Photo restored');
  };

  const handleConfirmPermanentDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    emitChange({
      primaryImage: '',
      savedPrimaryImage: '',
    });
    setPendingPermanentDelete(false);
    showToast(isId ? 'Foto tersimpan dihapus' : 'Saved photo removed');
  };

  // Upload handlers directly from Preview placeholders
  const handleMainFilePick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const url = await readImageFile(file);
    setPendingPermanentDelete(false);
    setValidationError(null);
    if (isSwapped) {
      emitChange({ secondaryImage: url });
    } else {
      emitChange({
        primaryImage: url,
        savedPrimaryImage: url,
      });
    }
  };

  const handleSelfieFilePick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const url = await readImageFile(file);
    if (isSwapped) {
      emitChange({ primaryImage: url, savedPrimaryImage: url });
    } else {
      emitChange({ secondaryImage: url });
    }
  };

  // Drag handlers for Selfie PIP (clamped strictly inside main photo box)
  const handleSelfiePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isPip) return;
    e.stopPropagation();
    const photoEl = photoBoxRef.current;
    const selfieEl = selfieBoxRef.current;
    if (!photoEl || !selfieEl) return;

    const photoRect = photoEl.getBoundingClientRect();
    const selfieRect = selfieEl.getBoundingClientRect();
    if (photoRect.width <= 0 || photoRect.height <= 0) return;

    e.currentTarget.setPointerCapture(e.pointerId);
    pipDragStateRef.current = {
      pointerId: e.pointerId,
      startClientX: e.clientX,
      startClientY: e.clientY,
      startLeftPx: selfieRect.left - photoRect.left,
      startTopPx: selfieRect.top - photoRect.top,
      photoWidth: photoRect.width,
      photoHeight: photoRect.height,
      pipWidth: selfieRect.width,
      pipHeight: selfieRect.height,
      moved: false,
    };
  };

  const handleSelfiePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = pipDragStateRef.current;
    if (!st || st.pointerId !== e.pointerId) return;
    const dx = e.clientX - st.startClientX;
    const dy = e.clientY - st.startClientY;
    if (!st.moved && Math.hypot(dx, dy) < 4) return;
    st.moved = true;

    const minInsetPx = 8;
    const maxLeftPx = Math.max(minInsetPx, st.photoWidth - st.pipWidth - minInsetPx);
    const maxTopPx = Math.max(minInsetPx, st.photoHeight - st.pipHeight - minInsetPx);

    const clampedLeft = Math.max(minInsetPx, Math.min(maxLeftPx, st.startLeftPx + dx));
    const clampedTop = Math.max(minInsetPx, Math.min(maxTopPx, st.startTopPx + dy));

    const nextCoords = {
      x: Number(((clampedLeft / st.photoWidth) * 100).toFixed(2)),
      y: Number(((clampedTop / st.photoHeight) * 100).toFixed(2)),
    };
    latestDragPipCoordsRef.current = nextCoords;
    setDragPipCoords(nextCoords);
  };

  const handleSelfiePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = pipDragStateRef.current;
    if (!st || st.pointerId !== e.pointerId) return;
    pipDragStateRef.current = null;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {}

    const finalCoords = latestDragPipCoordsRef.current;
    latestDragPipCoordsRef.current = null;

    if (st.moved && finalCoords) {
      emitChange({
        pipUseCustomPos: true,
        pipCustomX: finalCoords.x,
        pipCustomY: finalCoords.y,
      });
      setDragPipCoords(null);
      return;
    }

    setDragPipCoords(null);
    if (!rawPipImg) {
      selfieUploadInputRef.current?.click();
    }
  };

  // Drag handlers for panning main photo crop inside frame
  const handleMainPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isPip || !rawMainImg) return;
    const target = e.target as HTMLElement;
    if (target.closest('button') || target.closest('[data-selfie-pip]')) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    mainPanDragRef.current = {
      pointerId: e.pointerId,
      startClientX: e.clientX,
      startClientY: e.clientY,
      startPosX: mainPosX,
      startPosY: mainPosY,
      moved: false,
    };
  };

  const handleMainPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = mainPanDragRef.current;
    if (!st || st.pointerId !== e.pointerId) return;
    const dx = e.clientX - st.startClientX;
    const dy = e.clientY - st.startClientY;
    if (!st.moved && Math.hypot(dx, dy) < 4) return;
    st.moved = true;

    const nextX = Math.max(0, Math.min(100, Math.round(st.startPosX - dx * 0.25)));
    const nextY = Math.max(0, Math.min(100, Math.round(st.startPosY - dy * 0.25)));
    emitChange({ mainImageX: nextX, mainImageY: nextY });
  };

  const handleMainPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = mainPanDragRef.current;
    if (!st || st.pointerId !== e.pointerId) return;
    mainPanDragRef.current = null;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {}
  };

  // SEND Handler: validates main photo, saves post & media, displays saved result
  const handleSendClick = () => {
    if (isPip) return;
    setActivePopover(null);

    if (!rawMainImg) {
      setValidationError(
        isId
          ? 'Pilih atau unggah foto utama terlebih dahulu sebelum SEND.'
          : 'Please choose or upload a main photo before sending.'
      );
      return;
    }

    setValidationError(null);
    setIsSending(true);

    const newSubmittedPost: BeRealSavedPost = {
      id: `bereal-${Date.now()}`,
      createdAt: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
      primaryImage: rawMainImg,
      secondaryImage: rawPipImg,
      timerText: formattedTimer,
      audience,
      audienceLabel,
      flashEnabled,
      musicSong,
      musicArtist,
    };

    emitChange({
      savedPrimaryImage: safeData.primaryImage || rawMainImg,
      submittedPost: newSubmittedPost,
    });

    window.setTimeout(() => {
      onSavePost?.();
      setIsSending(false);
      setShowSubmittedSheet(true);
      showToast(isId ? 'BeReal berhasil disimpan!' : 'BeReal post saved!');
    }, 320);
  };

  const useLightPill = !isDark && !rawMainImg;
  const activePosted = safeData.submittedPost;

  return (
    <div className="w-full flex justify-center py-2 select-none">
      <div
        ref={targetRef}
        id="preview-target"
        data-au-export-target="true"
        style={{
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
          borderRadius: 'var(--preview-corner-radius, 0px)',
          width: `${effectiveWidth}px`,
          minWidth: `${effectiveWidth}px`,
          maxWidth: `${effectiveWidth}px`,
          minHeight: `${Math.round(effectiveWidth * (16 / 9))}px`,
          backgroundColor: isDark ? '#000000' : '#FFFFFF',
          color: isDark ? '#FFFFFF' : '#111111',
        }}
        className="relative overflow-hidden shadow-2xl flex flex-col mx-auto"
      >
        {/* Hidden native file pickers triggered by clicking empty placeholders */}
        <input
          ref={mainUploadInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleMainFilePick}
        />
        <input
          ref={selfieUploadInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleSelfieFilePick}
        />

        {/* Toast Feedback (Ignored in PNG Export) */}
        {toastMessage && (
          <div
            data-html2canvas-ignore="true"
            className="absolute top-3 left-1/2 -translate-x-1/2 z-50 px-3 py-1.5 rounded-full bg-neutral-900/95 border border-white/15 text-white text-[11px] font-semibold shadow-xl whitespace-nowrap pointer-events-none"
          >
            {toastMessage}
          </div>
        )}

        {/* ================= 1. HEADER (Chevron + BeReal. + Dynamic Countdown Timer) ================= */}
        <BeRealHeader
          isDark={isDark}
          isId={isId}
          isPip={isPip}
          showBackButton={showBackButton}
          showLogo={showLogo}
          logoText={logoText}
          rawLogoText={data.logoText}
          showTimer={showTimer}
          formattedTimer={formattedTimer}
          timerHours={timerHours}
          timerMinutes={timerMinutes}
          timerSeconds={timerSeconds}
          timerRunning={timerRunning}
          configuredTotalSeconds={configuredTotalSeconds}
          showSubmittedSheet={showSubmittedSheet}
          hasActivePosted={Boolean(activePosted)}
          activePopover={activePopover}
          canEditLogo={!isPip && Boolean(onUpdate || onChange)}
          onBackClick={() => {
            if (showSubmittedSheet) {
              setShowSubmittedSheet(false);
            } else if (activePopover) {
              setActivePopover(null);
            } else if (activePosted) {
              setShowSubmittedSheet(true);
            } else {
              showToast(isId ? 'Tampilan BeReal' : 'BeReal Capture');
            }
          }}
          onToggleTimerPopover={() =>
            !isPip && setActivePopover((cur) => (cur === 'timer' ? null : 'timer'))
          }
          onClosePopover={() => setActivePopover(null)}
          onEmitChange={emitChange}
          onResetTimer={() => {
            setLiveRemainingSeconds(configuredTotalSeconds);
            showToast(isId ? 'Timer direset' : 'Timer reset');
          }}
        />

        {/* ================= 2. MAIN PHOTO PREVIEW + DUAL CAMERA SELFIE + ACTION BAR ================= */}
        <div className="px-4 flex-1 flex flex-col justify-center">
          <div
            ref={photoBoxRef}
            onPointerDown={handleMainPointerDown}
            onPointerMove={handleMainPointerMove}
            onPointerUp={handleMainPointerUp}
            style={{ borderRadius: `${photoRadius}px` }}
            className={`relative w-full ${aspectClass} overflow-hidden shadow-2xl ${
              isDark ? 'bg-[#141416]' : 'bg-[#F4F4F5] border border-neutral-200'
            } ${
              rawMainImg && !isPip ? 'cursor-grab active:cursor-grabbing' : ''
            }`}
          >
            {/* Main Photo or Empty Camera Placeholder */}
            {rawMainImg ? (
              <img
                src={rawMainImg}
                alt="BeReal Main"
                draggable={false}
                crossOrigin="anonymous"
                referrerPolicy="no-referrer"
                style={{
                  objectPosition: `${mainPosX}% ${mainPosY}%`,
                  transform: mainScale !== 1 ? `scale(${mainScale})` : undefined,
                  transformOrigin: `${mainPosX}% ${mainPosY}%`,
                }}
                className="w-full h-full object-cover select-none pointer-events-none"
              />
            ) : (
              <div className={`w-full h-full flex flex-col items-center justify-center p-6 text-center ${isDark ? 'bg-[#141416]' : 'bg-[#F4F4F5]'}`}>
                <button
                  type="button"
                  onClick={() => !isPip && mainUploadInputRef.current?.click()}
                  className={`w-16 h-16 rounded-full border flex items-center justify-center mb-3 transition-colors cursor-pointer ${
                    isDark
                      ? 'bg-white/10 hover:bg-white/15 border-white/15 text-white'
                      : 'bg-black/5 hover:bg-black/10 border-black/10 text-[#111111]'
                  }`}
                >
                  <Camera className="w-7 h-7 stroke-[1.8]" />
                </button>
                <p className={`text-[13.5px] font-bold ${isDark ? 'text-white' : 'text-[#111111]'}`}>
                  {isId ? 'Belum Ada Foto Utama' : 'No Main Photo Yet'}
                </p>
                <p className={`text-[11.5px] mt-1 max-w-[220px] ${isDark ? 'text-neutral-400' : 'text-neutral-600'}`}>
                  {isId
                    ? 'Klik tombol di bawah atau unggah dari panel editor untuk memilih foto.'
                    : 'Tap below or upload from the editor panel to choose a photo.'}
                </p>

                <div
                  data-html2canvas-ignore="true"
                  className="mt-3.5 flex flex-wrap items-center justify-center gap-2"
                >
                  <button
                    type="button"
                    onClick={() => !isPip && mainUploadInputRef.current?.click()}
                    className={`px-3.5 py-1.5 rounded-full text-[11.5px] font-bold flex items-center gap-1.5 cursor-pointer ${
                      isDark ? 'bg-white text-black hover:bg-neutral-200' : 'bg-[#111111] text-white hover:bg-neutral-800'
                    }`}
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>{isId ? 'Unggah Foto' : 'Upload Photo'}</span>
                  </button>

                  {safeData.savedPrimaryImage && (
                    <button
                      type="button"
                      onClick={handleRestoreSavedPhoto}
                      className={`px-3 py-1.5 rounded-full text-[11.5px] font-semibold cursor-pointer ${
                        isDark ? 'bg-white/15 hover:bg-white/25 text-white' : 'bg-black/10 hover:bg-black/20 text-[#111111]'
                      }`}
                    >
                      {isId ? 'Pulihkan Foto' : 'Restore Saved'}
                    </button>
                  )}
                </div>

                {pendingPermanentDelete && safeData.savedPrimaryImage && (
                  <div
                    data-html2canvas-ignore="true"
                    className={`mt-3 px-3 py-2 rounded-xl border text-[10.5px] space-y-1.5 max-w-[240px] ${
                      isDark ? 'bg-black/75 border-white/15 text-neutral-300' : 'bg-white border-neutral-300 text-neutral-700'
                    }`}
                  >
                    <p>
                      {isId
                        ? 'Foto tersimpan sebelumnya masih aman. Hapus permanen?'
                        : 'Previously saved photo is kept safe. Delete permanently?'}
                    </p>
                    <button
                      type="button"
                      onClick={handleConfirmPermanentDelete}
                      className="px-2.5 py-1 rounded-lg bg-rose-500/20 hover:bg-rose-500/35 text-rose-500 font-bold cursor-pointer"
                    >
                      {isId ? 'Ya, Hapus Permanen' : 'Confirm Permanent Delete'}
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Top-Right Close / Temporary Clear Photo Button (X) */}
            {showClearPhotoButton && rawMainImg && (
              <button
                type="button"
                onClick={handleTempClearMainPhoto}
                title={
                  isId
                    ? 'Hapus foto sementara dari preview'
                    : 'Temporarily clear photo'
                }
                style={{
                  backgroundColor: 'rgba(65, 65, 68, 0.72)',
                }}
                className="absolute top-3.5 right-3.5 z-20 w-[30px] h-[30px] rounded-full backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/80 active:scale-95 transition-all cursor-pointer"
              >
                <X className="w-[15px] h-[15px] stroke-[2.4]" />
              </button>
            )}

            {/* Dual Camera / Front Camera Selfie (PIP) - Draggable within Main Photo */}
            {showSelfie && (
              <div
                ref={selfieBoxRef}
                data-selfie-pip="true"
                onPointerDown={handleSelfiePointerDown}
                onPointerMove={handleSelfiePointerMove}
                onPointerUp={handleSelfiePointerUp}
                style={{
                  ...getSelfiePositionStyle(),
                  borderRadius: `${pipRadius}px`,
                  borderWidth: `${pipBorderWidth}px`,
                  borderStyle: 'solid',
                  borderColor: isDark ? '#000000' : '#FFFFFF',
                }}
                title={
                  isId
                    ? 'Seret untuk memindahkan posisi selfie'
                    : 'Drag to reposition selfie'
                }
                className={`group absolute aspect-[3/4] overflow-hidden z-20 cursor-grab active:cursor-grabbing touch-none ${
                  isDark ? 'bg-[#1A1A1D]' : 'bg-[#E4E4E7]'
                }`}
              >
                {rawPipImg ? (
                  <img
                    src={rawPipImg}
                    alt="BeReal Selfie"
                    draggable={false}
                    crossOrigin="anonymous"
                    referrerPolicy="no-referrer"
                    style={{
                      objectPosition: `${selfiePosX}% ${selfiePosY}%`,
                      transform:
                        selfieScale !== 1 ? `scale(${selfieScale})` : undefined,
                      transformOrigin: `${selfiePosX}% ${selfiePosY}%`,
                    }}
                    className="w-full h-full object-cover select-none pointer-events-none"
                  />
                ) : (
                  <div className={`w-full h-full flex flex-col items-center justify-center p-1.5 text-center ${
                    isDark ? 'bg-[#1C1C1F] text-neutral-300' : 'bg-[#E4E4E7] text-neutral-700'
                  }`}>
                    <User className={`w-5 h-5 mb-0.5 stroke-[1.8] ${isDark ? 'text-neutral-400' : 'text-neutral-600'}`} />
                    <span className="text-[9.5px] font-bold leading-tight">
                      Selfie
                    </span>
                  </div>
                )}

                {/* Subtle quick camera swap/replace button on hover (Ignored in PNG export) */}
                {!isPip && (
                  <div
                    data-html2canvas-ignore="true"
                    className="absolute bottom-1.5 right-1.5 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <button
                      type="button"
                      onPointerDown={(e) => e.stopPropagation()}
                      onClick={(e) => {
                        e.stopPropagation();
                        selfieUploadInputRef.current?.click();
                      }}
                      className="w-6 h-6 rounded-full bg-black/75 text-white flex items-center justify-center hover:bg-black cursor-pointer"
                      title={isId ? 'Ganti Selfie' : 'Change Selfie'}
                    >
                      <Upload className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onPointerDown={(e) => e.stopPropagation()}
                      onClick={(e) => {
                        e.stopPropagation();
                        emitChange({ isSwapped: !isSwapped });
                      }}
                      className="w-6 h-6 rounded-full bg-black/75 text-white flex items-center justify-center hover:bg-black cursor-pointer"
                      title={isId ? 'Tukar Kamera' : 'Swap Cameras'}
                    >
                      <ArrowLeftRight className="w-3 h-3" />
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Photo Action Buttons Bar (Bottom Inside Main Photo) */}
            {showActionBar &&
              (showAddFriend || showAudience || showFlash || showMusic) && (
                <div className="absolute bottom-3.5 inset-x-2.5 z-20 flex items-center justify-center gap-1.5 flex-nowrap">
                  {/* A. Add Friend */}
                  {showAddFriend && (
                    <button
                      type="button"
                      disabled={!addFriendEnabled}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (!addFriendEnabled || isPip) return;
                        setActivePopover((cur) =>
                          cur === 'add-friend' ? null : 'add-friend'
                        );
                      }}
                      style={{
                        backgroundColor: useLightPill ? 'rgba(228, 228, 231, 0.92)' : 'rgba(62, 62, 65, 0.78)',
                      }}
                      className={`h-[33px] rounded-full backdrop-blur-md flex items-center justify-center shrink-0 transition-all ${
                        useLightPill ? 'text-[#111111]' : 'text-white'
                      } ${
                        addFriendLabel ? 'px-3 gap-1.5' : 'w-[36px] px-0'
                      } ${
                        addFriendEnabled
                          ? `${useLightPill ? 'hover:bg-neutral-300' : 'hover:bg-neutral-700/90'} active:scale-95 cursor-pointer`
                          : 'opacity-45 cursor-not-allowed'
                      }`}
                      title={isId ? 'Tambah Teman' : 'Add Friend'}
                    >
                      <UserPlus className={`w-[15.5px] h-[15.5px] shrink-0 stroke-[2] ${useLightPill ? 'text-[#111111]' : 'text-white'}`} />
                      {addFriendLabel && (
                        <span className="text-[12.5px] font-semibold whitespace-nowrap leading-none">
                          {addFriendLabel}
                        </span>
                      )}
                    </button>
                  )}

                  {/* B. Audience (My Friends) */}
                  {showAudience && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (isPip) return;
                        setActivePopover((cur) =>
                          cur === 'audience' ? null : 'audience'
                        );
                      }}
                      style={{
                        backgroundColor: useLightPill ? 'rgba(228, 228, 231, 0.92)' : 'rgba(62, 62, 65, 0.78)',
                      }}
                      className={`h-[33px] px-3.5 rounded-full backdrop-blur-md flex items-center justify-center gap-1.5 shrink-0 active:scale-95 transition-all cursor-pointer ${
                        useLightPill ? 'text-[#111111] hover:bg-neutral-300' : 'text-white hover:bg-neutral-700/90'
                      }`}
                      title={isId ? 'Pilih Audiens' : 'Select Audience'}
                    >
                      <AudienceIcon audience={audience} useLightPill={useLightPill} />
                      <span className="text-[12.5px] font-semibold whitespace-nowrap leading-none">
                        {audienceLabel}
                      </span>
                    </button>
                  )}

                  {/* C. Flash (Off / On) */}
                  {showFlash && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (isPip) return;
                        emitChange({ flashEnabled: !flashEnabled });
                      }}
                      style={{
                        backgroundColor: useLightPill ? 'rgba(228, 228, 231, 0.92)' : 'rgba(62, 62, 65, 0.78)',
                      }}
                      className={`h-[33px] px-3.5 rounded-full backdrop-blur-md flex items-center justify-center gap-1.5 shrink-0 active:scale-95 transition-all cursor-pointer ${
                        useLightPill ? 'text-[#111111] hover:bg-neutral-300' : 'text-white hover:bg-neutral-700/90'
                      }`}
                      title={isId ? 'Ubah Status Flash' : 'Toggle Flash'}
                    >
                      <SendStatusIcon
                        slashed={!flashEnabled}
                        className={`w-[14px] h-[14px] shrink-0 ${useLightPill ? 'text-[#111111]' : 'text-white'}`}
                      />
                      <span className="text-[12.5px] font-semibold whitespace-nowrap leading-none">
                        {flashText}
                      </span>
                    </button>
                  )}

                  {/* D. Music */}
                  {showMusic && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (isPip) return;
                        setActivePopover((cur) =>
                          cur === 'music' ? null : 'music'
                        );
                      }}
                      style={{
                        backgroundColor: useLightPill ? 'rgba(228, 228, 231, 0.92)' : 'rgba(62, 62, 65, 0.78)',
                      }}
                      className={`h-[33px] rounded-full backdrop-blur-md flex items-center justify-center shrink-0 active:scale-95 transition-all cursor-pointer ${
                        useLightPill ? 'text-[#111111] hover:bg-neutral-300' : 'text-white hover:bg-neutral-700/90'
                      } ${
                        musicSong && showMusicLabel
                          ? 'px-3 gap-1.5 max-w-[125px]'
                          : 'w-[36px] px-0'
                      }`}
                      title={
                        musicSong
                          ? `${musicSong}${musicArtist ? ` - ${musicArtist}` : ''}`
                          : isId
                          ? 'Tambah Musik'
                          : 'Add Music'
                      }
                    >
                      <MusicPillIcon musicIconType={musicIconType} useLightPill={useLightPill} />
                      {musicSong && showMusicLabel && (
                        <span className="text-[12px] font-semibold truncate leading-none">
                          {musicSong}
                        </span>
                      )}
                    </button>
                  )}
                </div>
              )}

            {/* ================= ACTION POPOVERS (Ignored in PNG Export) ================= */}
            <BeRealPopovers
              activePopover={activePopover}
              isPip={isPip}
              isId={isId}
              friendDraft={friendDraft}
              setFriendDraft={setFriendDraft}
              addedFriends={addedFriends}
              audience={audience}
              musicSong={musicSong}
              musicArtist={musicArtist}
              rawMusicSong={safeData.musicSong}
              rawMusicArtist={safeData.musicArtist}
              musicIconType={musicIconType}
              onClose={() => setActivePopover(null)}
              onEmitChange={emitChange}
              onShowToast={showToast}
            />
          </div>
        </div>

        {/* Inline Validation Alert if user clicks SEND with no main photo (Ignored in PNG Export) */}
        {validationError && (
          <div
            data-html2canvas-ignore="true"
            className="mx-4 mt-2 px-3 py-2 rounded-xl bg-rose-500/15 border border-rose-500/35 text-rose-200 text-[11.5px] flex items-center justify-between gap-2"
          >
            <span>{validationError}</span>
            <button
              type="button"
              onClick={() => mainUploadInputRef.current?.click()}
              className="px-2.5 py-1 rounded-lg bg-white text-black text-[11px] font-bold shrink-0 cursor-pointer"
            >
              {isId ? 'Pilih Foto' : 'Choose'}
            </button>
          </div>
        )}

        {/* ================= 3. BOTTOM SEND BUTTON ================= */}
        {showSendButton && (
          <div className="px-4 py-6 shrink-0 flex items-center justify-center">
            <button
              type="button"
              onClick={handleSendClick}
              disabled={isSending}
              className={`inline-flex items-center justify-center gap-2 hover:opacity-85 active:scale-95 transition-all cursor-pointer disabled:opacity-60 ${
                isDark ? 'text-white' : 'text-[#111111]'
              }`}
            >
              <span className="text-[27px] font-black tracking-[-0.02em] leading-none uppercase">
                {isSending
                  ? isId
                    ? 'MENYIMPAN...'
                    : 'SAVING...'
                  : sendButtonText}
              </span>
              <SendTriangleIcon className={`w-[18px] h-[18px] shrink-0 translate-y-[0.5px] ${isDark ? 'text-white' : 'text-[#111111]'}`} />
            </button>
          </div>
        )}

        {/* ================= 4. SUBMITTED / SAVED POST VIEW OVERLAY (Ignored in PNG Export) ================= */}
        {showSubmittedSheet && activePosted && !isPip && (
          <BeRealSubmittedSheet
            activePosted={activePosted}
            isDark={isDark}
            isId={isId}
            logoText={logoText}
            pipRadius={pipRadius}
            pipBorderWidth={pipBorderWidth}
            selfiePositionStyle={getSelfiePositionStyle()}
            musicIconType={musicIconType}
            useLightPill={useLightPill}
            onClose={() => setShowSubmittedSheet(false)}
          />
        )}
      </div>
    </div>
  );
};

