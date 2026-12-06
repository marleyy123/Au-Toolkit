import { useEffect } from 'react';
import type { Dispatch, MutableRefObject, SetStateAction } from 'react';
import type { AuthLifecycleStage } from '../../auth/components/access/AppLoadingScreen';
import type { AUFolder, PlatformTab } from '../../../types';
import {
  loadUserWorkspaceFromFirestore,
  subscribeUserWorkspaceFromFirestore,
} from '../../../firebase';
import {
  ALL_PLATFORM_TABS,
  getFormStorageKey,
  getInitialTabData,
  getLocalUpdateStorageKey,
  getModuleFoldersKey,
  getPendingCloudSyncStorageKey,
  loadAllStoredActiveFolderIds,
  loadAllStoredModuleFolders,
} from '../workspaceStorage';
import type { CloudConnectionState } from '../components/header/CloudSyncIndicator';
import { persistUserAssets, readPersistentUserAssets } from '../../../utils/userAssets';

type UseWorkspaceCloudHydrationArgs = {
  enabled: boolean;
  authUser: any;
  userAccountKey: string;
  clientSessionId: string;
  accountSyncGenerationRef: MutableRefObject<number>;
  isHydratedRef: MutableRefObject<boolean>;
  isApplyingCloudAssetsRef: MutableRefObject<boolean>;
  hasLocalUserEditsInSessionRef: MutableRefObject<boolean>;
  moduleFoldersRef: MutableRefObject<Record<string, AUFolder[]>>;
  activeFolderIdsRef: MutableRefObject<Record<string, string>>;
  forceCloudWorkspaceSyncNowRef: MutableRefObject<() => void | Promise<void>>;
  applyCloudWorkspaceDataRef: MutableRefObject<(cloudData: any, forceHydrate?: boolean) => void>;
  setCloudSyncState: Dispatch<SetStateAction<CloudConnectionState>>;
  setIsInitialCloudLoading: Dispatch<SetStateAction<boolean>>;
  setIsHydrated: Dispatch<SetStateAction<boolean>>;
  setAuthLifecycleStage: Dispatch<SetStateAction<AuthLifecycleStage>>;
  setLastSyncedTime: Dispatch<SetStateAction<Date | null>>;
  setModuleFolders: Dispatch<SetStateAction<Record<string, AUFolder[]>>>;
  setActiveFolderIds: Dispatch<SetStateAction<Record<string, string>>>;
  loadTabFormData: (tab: PlatformTab, data: any) => void;
};

export function useWorkspaceCloudHydration({
  enabled,
  authUser,
  userAccountKey,
  clientSessionId,
  accountSyncGenerationRef,
  isHydratedRef,
  isApplyingCloudAssetsRef,
  hasLocalUserEditsInSessionRef,
  moduleFoldersRef,
  activeFolderIdsRef,
  forceCloudWorkspaceSyncNowRef,
  applyCloudWorkspaceDataRef,
  setCloudSyncState,
  setIsInitialCloudLoading,
  setIsHydrated,
  setAuthLifecycleStage,
  setLastSyncedTime,
  setModuleFolders,
  setActiveFolderIds,
  loadTabFormData,
}: UseWorkspaceCloudHydrationArgs) {
  useEffect(() => {
    const userEmailOrId = authUser?.uid;
    if (!userEmailOrId) {
      accountSyncGenerationRef.current += 1;
      setCloudSyncState('signed_out');
      setIsInitialCloudLoading(false);
      setIsHydrated(true);
      isHydratedRef.current = true;
      setAuthLifecycleStage((prev) => (prev === 'LOAD_USER_DATA' || prev === 'HYDRATE_DATA' ? 'READY' : prev));
      return;
    }

    if (!enabled) return;

    const expectedUid = userEmailOrId;
    const generation = ++accountSyncGenerationRef.current;
    let disposed = false;
    let initialSnapshotHandled = false;
    let initialRecoveryPending = false;
    let latestSnapshot: any = null;
    const isCurrentAccount = () =>
      !disposed &&
      accountSyncGenerationRef.current === generation &&
      authUser?.uid === expectedUid;

    setCloudSyncState('syncing');

    isApplyingCloudAssetsRef.current = true;
    try {
      persistUserAssets(expectedUid, readPersistentUserAssets(expectedUid, authUser?.email), true);
    } finally {
      isApplyingCloudAssetsRef.current = false;
    }

    setIsInitialCloudLoading(true);
    setIsHydrated(false);
    isHydratedRef.current = false;
    setAuthLifecycleStage((prev) => (prev === 'LOAD_USER_DATA' ? 'HYDRATE_DATA' : prev));
    const hydrationSafetyTimer = setTimeout(() => {
      if (!isCurrentAccount()) return;
      setIsInitialCloudLoading(false);
      setIsHydrated(true);
      isHydratedRef.current = true;
      setAuthLifecycleStage((prev) => (prev === 'HYDRATE_DATA' || prev === 'LOAD_USER_DATA' ? 'READY' : prev));
    }, 6000);

    const hydrateInitialWorkspace = (cloudWorkspace: any) => {
        if (!isCurrentAccount()) return;
        clearTimeout(hydrationSafetyTimer);
        setIsInitialCloudLoading(false);
        if (cloudWorkspace && cloudWorkspace.hasLoadedData && cloudWorkspace.status === 'loaded') {
          const hasPendingLocalSync = localStorage.getItem(getPendingCloudSyncStorageKey(userAccountKey)) === 'true';
          const localLastUpdated = parseInt(localStorage.getItem(getLocalUpdateStorageKey(userAccountKey)) || '0', 10);
          const cloudUpdatedAt = cloudWorkspace.updatedAt ? new Date(cloudWorkspace.updatedAt).getTime() : 0;
          const hasNewerLocalEdits =
            (hasPendingLocalSync || hasLocalUserEditsInSessionRef.current) &&
            localLastUpdated > 0 &&
            (!cloudUpdatedAt || localLastUpdated >= cloudUpdatedAt);

          if (hasNewerLocalEdits) {
            // If this browser never loaded custom folders (only default folder-1) before timing out,
            // merge any cloud custom folders so a slow-network local edit never wipes cloud folders.
            if (cloudWorkspace.moduleFolders && typeof cloudWorkspace.moduleFolders === 'object') {
              const currentFolders = { ...(moduleFoldersRef.current || {}) };
              let mergedAny = false;
              Object.entries(cloudWorkspace.moduleFolders).forEach(([tab, cloudList]) => {
                if (!Array.isArray(cloudList) || cloudList.length === 0) return;
                const localList = currentFolders[tab] || [];
                const isDefaultOnlyLocal =
                  localList.length === 0 ||
                  (localList.length === 1 && localList[0]?.id === 'folder-1' && !localStorage.getItem(getModuleFoldersKey(userAccountKey, tab as PlatformTab)));
                if (isDefaultOnlyLocal) {
                  const localIds = new Set(localList.map((f) => f?.id).filter(Boolean));
                  const missingFromLocal = cloudList.filter((cf: any) => cf?.id && !localIds.has(cf.id));
                  if (missingFromLocal.length > 0) {
                    currentFolders[tab] = [...localList, ...missingFromLocal];
                    mergedAny = true;
                  }
                }
              });
              if (mergedAny) {
                moduleFoldersRef.current = currentFolders;
                setModuleFolders(currentFolders);
              }
            }
            setIsHydrated(true);
            isHydratedRef.current = true;
            void forceCloudWorkspaceSyncNowRef.current();
          } else {
            applyCloudWorkspaceDataRef.current(cloudWorkspace, true);
            setCloudSyncState('synced');
            setLastSyncedTime(new Date());
          }
        } else if (cloudWorkspace && (cloudWorkspace.isNewUser || cloudWorkspace.status === 'new_user')) {
          const localFolders = loadAllStoredModuleFolders(userAccountKey, ALL_PLATFORM_TABS);
          const hasExistingLocalData = ALL_PLATFORM_TABS.some((tab) => {
            const hasFolderStorage = Boolean(localStorage.getItem(getModuleFoldersKey(userAccountKey, tab)));
            const hasFormStorage = Boolean(localStorage.getItem(getFormStorageKey(userAccountKey, tab)));
            return hasFolderStorage || hasFormStorage;
          });

          if (hasExistingLocalData || hasLocalUserEditsInSessionRef.current) {
            setModuleFolders(localFolders);
            moduleFoldersRef.current = localFolders;
            const loadedActiveIds = loadAllStoredActiveFolderIds(userAccountKey, ALL_PLATFORM_TABS);
            setActiveFolderIds(loadedActiveIds);
            activeFolderIdsRef.current = loadedActiveIds;
            ALL_PLATFORM_TABS.forEach((tab) => {
              const tabFolders = localFolders[tab] || [];
              const tabFolderId = loadedActiveIds[tab] || tabFolders[0]?.id;
              const currentFolder = tabFolders.find((folder) => folder.id === tabFolderId) || tabFolders[0];
              if (currentFolder && currentFolder.data) {
                loadTabFormData(tab, currentFolder.data);
              }
            });
            setIsHydrated(true);
            isHydratedRef.current = true;
            forceCloudWorkspaceSyncNowRef.current();
            setAuthLifecycleStage((prev) => (prev === 'LOAD_USER_DATA' || prev === 'HYDRATE_DATA' ? 'READY' : prev));
            return;
          }

          const cleanFolders: Record<string, AUFolder[]> = {};
          const cleanActiveIds: Record<string, string> = {};
          ALL_PLATFORM_TABS.forEach((tab) => {
            cleanFolders[tab] = [{ id: 'folder-1', name: 'Folder 1', data: getInitialTabData(tab), order: 1 }];
            cleanActiveIds[tab] = 'folder-1';
            loadTabFormData(tab, getInitialTabData(tab));
          });
          setModuleFolders(cleanFolders);
          moduleFoldersRef.current = cleanFolders;
          setActiveFolderIds(cleanActiveIds);
          activeFolderIdsRef.current = cleanActiveIds;
          setIsHydrated(true);
          isHydratedRef.current = true;
          forceCloudWorkspaceSyncNowRef.current();
          setCloudSyncState('synced');
          setLastSyncedTime(new Date());
          setAuthLifecycleStage((prev) => (prev === 'LOAD_USER_DATA' || prev === 'HYDRATE_DATA' ? 'READY' : prev));
          return;
        } else {
          setCloudSyncState(typeof navigator !== 'undefined' && !navigator.onLine ? 'offline' : 'error');
        }
        setIsHydrated(true);
        isHydratedRef.current = true;
        setAuthLifecycleStage((prev) => (prev === 'LOAD_USER_DATA' || prev === 'HYDRATE_DATA' ? 'READY' : prev));
      };
    const handleInitialError = () => {
        if (!isCurrentAccount()) return;
        clearTimeout(hydrationSafetyTimer);
        setIsInitialCloudLoading(false);
        setIsHydrated(true);
        isHydratedRef.current = true;
        setCloudSyncState(typeof navigator !== 'undefined' && !navigator.onLine ? 'offline' : 'error');
        setAuthLifecycleStage((prev) => (prev === 'LOAD_USER_DATA' || prev === 'HYDRATE_DATA' ? 'READY' : prev));
      };

    const unsubscribe = subscribeUserWorkspaceFromFirestore(
      userEmailOrId,
      (cloudData) => {
        if (!cloudData || !isCurrentAccount()) return;
        latestSnapshot = cloudData;
        if (!initialSnapshotHandled) {
          // If local cache already has complete workspace data, hydrate immediately without waiting for network!
          if (cloudData.fromCache) {
            if (cloudData.hasLoadedData && cloudData.status === 'loaded' && !cloudData.needsRecovery) {
              console.log('[WorkspaceCloudHydration] Instant local cache hydration applied');
              initialSnapshotHandled = true;
              hydrateInitialWorkspace(cloudData);
            }
            return;
          }
          if (initialRecoveryPending) return;
          if (cloudData.needsRecovery) {
            initialRecoveryPending = true;
            loadUserWorkspaceFromFirestore(userEmailOrId)
              .then((recovered) => {
                if (!isCurrentAccount()) return;
                initialSnapshotHandled = true;
                hydrateInitialWorkspace(latestSnapshot && !latestSnapshot.needsRecovery ? latestSnapshot : recovered);
              })
              .catch(handleInitialError);
          } else {
            initialSnapshotHandled = true;
            hydrateInitialWorkspace(cloudData);
          }
          return;
        }
        if (cloudData.updatedBy === clientSessionId) {
          return;
        }
        applyCloudWorkspaceDataRef.current(cloudData, false);
        if (localStorage.getItem(getPendingCloudSyncStorageKey(userAccountKey)) === 'true') return;
        setCloudSyncState('synced');
        setLastSyncedTime(new Date());
      },
      () => {
        handleInitialError();
      }
    );

    return () => {
      disposed = true;
      clearTimeout(hydrationSafetyTimer);
      unsubscribe();
    };
  }, [enabled, authUser?.uid, userAccountKey]);
}
