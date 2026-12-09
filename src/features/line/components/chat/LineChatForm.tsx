import React, { useEffect, useState, useRef } from 'react';
import { LineChatData, LineChatMessage, LineMessageType, CharacterPreset, LineThemePreset } from '../../../../types';
import { CharacterSelector, SaveProfileButton } from '../../../../components/FormControls';
import { useLanguage } from '../../../../context/LanguageContext';
import { useTheme } from '../../../../context/ThemeContext';
import { getLineCurrentTime } from './LineThemeHelpers';
import { LINE_THEME_PRESETS_FORM, getDeterministicMemberColor } from './LineThemePresets';
import { LineMessageCard } from './LineMessageCard';
import { LineHeaderStickersTab } from './LineHeaderStickersTab';
import { LineThemeTab } from './LineThemeTab';
import {
  AutoTimeMode,
  autoSequenceMessageTimes,
  cascadeMessageTime,
  applyTimeToDownstream,
  getCurrentChatTime,
  getLastMessageTime,
  getNextAutoMessageTime,
} from '../../../../utils/chatTimeUtils';
import {
  CustomLineSticker,
  INITIAL_GDRIVE_STICKERS,
  DEFAULT_GDRIVE_FOLDER_URL,
  parseGoogleDriveOrImageUrl,
  fetchGoogleDriveFolderStickers,
  parseBatchStickerUrls,
} from '../../../../utils/stickerUtils';
import {
  createSafeObjectURL,
  revokeSafeObjectURL,
  isBlobUrl,
  persistLocalImageBlob,
} from '../../../../utils/imageManager';
import { auth } from '../../../../firebase';
import {
  readPersistentUserAssets,
  subscribePersistentUserAssets,
  updatePersistentUserAsset,
} from '../../../../utils/userAssets';
import {
  FormCategoryTabs,
  FormSectionCard,
  FormCollapseAllButton,
} from '../../../../components/FormSectionUI';
import {
  Palette,
  Clock,
  Smile,
  Sparkles,
  MessageSquare,
  Image as ImageIcon,
  Mic,
  FileText,
  MapPin,
  Calendar,
  User,
  ArrowLeftRight,
} from 'lucide-react';
import {
  ChatFormQuickAddBar,
  QuickAddCallIcon,
  QuickAddMissedCallIcon,
  QuickAddMissedVideoIcon,
  QuickAddVideoCallIcon,
  QuickAddViewOnceIcon,
} from '../../../../components/ChatFormQuickAddBar';

interface Props {
  data: LineChatData;
  onChange: (updated: LineChatData) => void;
  characters: CharacterPreset[];
  activeCharacterId?: string;
  onSaveCharacter: () => void;
  onSaveProfile?: () => void;
  onSelectCharacter: (char: CharacterPreset) => void;
  onDeleteCharacter?: (id: string) => void;
  onRenameCharacter?: (id: string, newName: string) => void;
}

export const LineChatForm: React.FC<Props> = ({
  data,
  onChange,
  characters,
  activeCharacterId,
  onSaveCharacter,
  onSaveProfile,
  onSelectCharacter,
  onDeleteCharacter,
  onRenameCharacter,
}) => {
  const { isId } = useLanguage();
  const { isDark: isEditorDark } = useTheme();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [activeTab, setActiveTab] = useState<'messages' | 'header' | 'theme'>('messages');
  const [collapsedMsgIds, setCollapsedMsgIds] = useState<Record<string, boolean>>({});
  const [openSenderNameIds, setOpenSenderNameIds] = useState<Record<string, boolean>>({});
  const [showFineTuneColors, setShowFineTuneColors] = useState(false);
  const [isSyncingGDrive, setIsSyncingGDrive] = useState(false);
  const [gdriveSyncStatus, setGdriveSyncStatus] = useState<string | null>(null);

  const groupMemberChips = React.useMemo(() => {
    const map = new Map<string, { name: string; color: string; avatar?: string }>();
    const addMember = (raw: string, preferredColor?: string, preferredAvatar?: string) => {
      const name = raw.trim();
      if (!name) return;
      const low = name.toLowerCase();
      if (low === 'you' || low === 'aku' || low === 'me' || low === 'kamu' || low === 'saya' || low === 'anda') return;
      const existing = map.get(low);
      if (existing) {
        if (!existing.avatar && preferredAvatar) existing.avatar = preferredAvatar;
        if (!existing.color && preferredColor) existing.color = preferredColor;
        return;
      }
      map.set(low, {
        name,
        color: preferredColor || getDeterministicMemberColor(name),
        avatar: preferredAvatar || undefined,
      });
    };
    (data.messages || []).forEach((m) => {
      if (m.senderName) addMember(m.senderName, m.senderColor, m.senderAvatar);
    });
    (data.groupParticipants || '').split(',').forEach((p) => addMember(p));
    return Array.from(map.values());
  }, [data.groupParticipants, data.messages]);

  const [customStickers, setCustomStickers] = useState<CustomLineSticker[]>(() => {
    try {
      const saved = readPersistentUserAssets(auth.currentUser?.uid, auth.currentUser?.email).lineCustomStickers;
      if (saved.length > 0) {
        const existingUrls = new Set(saved.map((s: CustomLineSticker) => s.url));
        const missing = INITIAL_GDRIVE_STICKERS.filter((s) => !existingUrls.has(s.url));
        return [...saved, ...missing];
      }
    } catch {}
    return INITIAL_GDRIVE_STICKERS;
  });

  useEffect(() => subscribePersistentUserAssets((assets) => {
    const existingUrls = new Set(assets.lineCustomStickers.map((sticker: CustomLineSticker) => sticker.url));
    const missing = INITIAL_GDRIVE_STICKERS.filter((sticker) => !existingUrls.has(sticker.url));
    setCustomStickers([...assets.lineCustomStickers, ...missing]);
  }), []);

  const [directStickerUrl, setDirectStickerUrl] = useState('');
  const [directStickerName, setDirectStickerName] = useState('');
  const [batchStickerText, setBatchStickerText] = useState('');
  const [showBatchModal, setShowBatchModal] = useState(false);
  const [showStickerManager, setShowStickerManager] = useState(false);
  const [isStickerAdminUnlocked, setIsStickerAdminUnlocked] = useState(false);
  const [showPinModal, setShowPinModal] = useState(false);

  const stickerClickCountRef = useRef<number>(0);
  const stickerClickTimerRef = useRef<NodeJS.Timeout | null>(null);

  const messages = data.messages || [];
  const allCollapsed = messages.length > 0 && messages.every((m, idx) => Boolean(collapsedMsgIds[m.id || String(idx)]));
  const toggleCollapseAll = () => {
    const next: Record<string, boolean> = {};
    const target = !allCollapsed;
    messages.forEach((m, idx) => {
      next[m.id || String(idx)] = target;
    });
    setCollapsedMsgIds(next);
  };

  const handleStickerIconClick = () => {
    stickerClickCountRef.current += 1;
    if (stickerClickTimerRef.current) {
      clearTimeout(stickerClickTimerRef.current);
    }
    if (stickerClickCountRef.current >= 3) {
      stickerClickCountRef.current = 0;
      if (!isStickerAdminUnlocked) {
        setShowPinModal(true);
      } else {
        setShowStickerManager((prev) => !prev);
      }
    } else {
      stickerClickTimerRef.current = setTimeout(() => {
        stickerClickCountRef.current = 0;
      }, 600);
    }
  };

  const handleUpdateCustomStickers = (
    updater: CustomLineSticker[] | ((prev: CustomLineSticker[]) => CustomLineSticker[])
  ) => {
    setCustomStickers((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      try {
        updatePersistentUserAsset(auth.currentUser?.uid, auth.currentUser?.email, 'lineCustomStickers', next);
      } catch {
        console.warn('Storage limit reached for custom stickers');
      }
      return next;
    });
  };

  const handleAddDirectSticker = () => {
    if (!directStickerUrl.trim()) return;
    const parsedUrl = parseGoogleDriveOrImageUrl(directStickerUrl.trim());
    if (!parsedUrl) return;
    const newStk: CustomLineSticker = {
      id: `stk-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      name: directStickerName.trim() || (isId ? `Stiker ${customStickers.length + 1}` : `Sticker ${customStickers.length + 1}`),
      url: parsedUrl,
      dateAdded: Date.now(),
    };
    handleUpdateCustomStickers([newStk, ...customStickers]);
    setDirectStickerUrl('');
    setDirectStickerName('');
  };

  const handleImportBatchUrls = () => {
    if (!batchStickerText.trim()) return;
    const parsed = parseBatchStickerUrls(batchStickerText);
    if (parsed.length > 0) {
      handleUpdateCustomStickers([...parsed, ...customStickers]);
      setBatchStickerText('');
      setShowBatchModal(false);
    }
  };

  const handleResetDefaultStickers = () => {
    handleUpdateCustomStickers(INITIAL_GDRIVE_STICKERS);
  };

  const handleSyncGoogleDrive = async (folderUrlOrId?: string) => {
    const targetUrl = folderUrlOrId?.trim() || DEFAULT_GDRIVE_FOLDER_URL;
    setIsSyncingGDrive(true);
    setGdriveSyncStatus(isId ? 'Menghubungkan ke Google Drive...' : 'Connecting to Google Drive...');
    try {
      const fetched = await fetchGoogleDriveFolderStickers(targetUrl);
      if (fetched.length > 0) {
        handleUpdateCustomStickers(fetched);
        setGdriveSyncStatus(isId ? `Berhasil sinkron ${fetched.length} stiker transparan!` : `Synced ${fetched.length} transparent stickers!`);
      } else {
        setGdriveSyncStatus(isId ? 'Tidak ada file gambar ditemukan pada folder tersebut.' : 'No image files found in folder.');
      }
    } catch (err) {
      console.error(err);
      setGdriveSyncStatus(isId ? 'Gagal sinkronisasi folder Google Drive.' : 'Failed to sync Google Drive folder.');
    } finally {
      setIsSyncingGDrive(false);
      setTimeout(() => setGdriveSyncStatus(null), 3500);
    }
  };

  const handleUploadLocalStickers = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const newItems: { item: CustomLineSticker; file: File }[] = [];
    for (let idx = 0; idx < files.length; idx++) {
      const file = files[idx];
      const instantUrl = createSafeObjectURL(file);
      const item: CustomLineSticker = {
        id: `local-stk-${Date.now()}-${idx}-${Math.random().toString(36).substring(2, 6)}`,
        name: file.name.replace(/\.[^/.]+$/, ''),
        url: instantUrl,
      };
      newItems.push({ item, file });
    }

    if (newItems.length > 0) {
      setCustomStickers((prev) => [...newItems.map((entry) => entry.item), ...prev]);
      const firebaseUser = auth.currentUser;
      if (!firebaseUser?.uid) {
        newItems.forEach(({ item }) => revokeSafeObjectURL(item.url));
        setCustomStickers((prev) => prev.filter((sticker) => !newItems.some(({ item }) => item.id === sticker.id)));
        setGdriveSyncStatus(isId ? 'Login diperlukan untuk menyimpan stiker.' : 'Sign in is required to save stickers.');
      } else {
        Promise.all(newItems.map(async ({ item, file }) => {
          const mediaRef = await persistLocalImageBlob(firebaseUser.uid, file, 'line:stickers');
          return { ...item, url: mediaRef, dateAdded: Date.now() };
        }))
          .then((uploadedItems) => {
            handleUpdateCustomStickers([...uploadedItems, ...customStickers]);
          })
          .catch((error) => {
            console.warn('Sticker upload failed:', error);
            setCustomStickers(customStickers);
            setGdriveSyncStatus(isId ? 'Upload stiker gagal. Coba lagi.' : 'Sticker upload failed. Please try again.');
          })
          .finally(() => newItems.forEach(({ item }) => revokeSafeObjectURL(item.url)));
      }
    }

    e.target.value = '';
  };

  const handleDeleteSticker = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    const target = customStickers.find((s) => s.id === id);
    if (target && isBlobUrl(target.url)) {
      revokeSafeObjectURL(target.url);
    }
    const updated = customStickers.filter((s) => s.id !== id);
    handleUpdateCustomStickers(updated);
  };

  const updateField = <K extends keyof LineChatData>(key: K, value: LineChatData[K]) => {
    onChange({ ...data, [key]: value });
  };

  const updateFields = (fields: Partial<LineChatData>) => {
    onChange({ ...data, ...fields });
  };

  const isThemeCustomizationOpen = Boolean(data.useCustomColors);

  const handleToggleThemeCustomization = (e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    const panel = document.getElementById('customization-panel');
    const savedPanelScroll = panel ? panel.scrollTop : 0;
    const savedWinScroll = window.scrollY || document.documentElement.scrollTop || 0;

    const nextState = !isThemeCustomizationOpen;
    if (nextState) {
      const targetId =
        data.themePreset === 'soft-red'
          ? 'wine'
          : data.themePreset === 'yellow-green'
          ? 'soft-sage'
          : data.themePreset || 'classic-sky';
      const preset =
        LINE_THEME_PRESETS_FORM.find((p) => p.id === targetId) ||
        LINE_THEME_PRESETS_FORM[0];
      onChange({
        ...data,
        useCustomColors: true,
        themePreset: data.themePreset && data.themePreset !== 'custom' ? data.themePreset : preset.id,
        chatWallpaperColor: data.chatWallpaperColor || preset.chatWallpaperColor,
        headerCustomBgColor: data.headerCustomBgColor || preset.headerCustomBgColor,
        headerTextColor: data.headerTextColor || preset.headerTextColor,
        senderBubbleColor: data.senderBubbleColor || preset.senderBubbleColor,
        receiverBubbleColor: data.receiverBubbleColor || preset.receiverBubbleColor,
        senderTextColor: data.senderTextColor || preset.senderTextColor,
        receiverTextColor: data.receiverTextColor || preset.receiverTextColor,
        actionIconsColor: data.actionIconsColor || preset.actionIconsColor,
        plusButtonColor: data.plusButtonColor || preset.bottomIconsColor || preset.actionIconsColor,
      });
    } else {
      updateField('useCustomColors', false);
    }

    requestAnimationFrame(() => {
      if (panel && panel.scrollTop !== savedPanelScroll) {
        panel.scrollTop = savedPanelScroll;
      }
      if ((window.scrollY || document.documentElement.scrollTop) !== savedWinScroll) {
        window.scrollTo(0, savedWinScroll);
      }
    });
  };

  const handleResetCustomColors = () => {
    const classic = LINE_THEME_PRESETS_FORM[0];
    onChange({
      ...data,
      useCustomColors: false,
      themePreset: 'classic-sky',
      chatWallpaperType: 'default-sky',
      chatWallpaperUrl: '',
      headerBgStyle: 'light-gray',
      chatWallpaperColor: classic.chatWallpaperColor,
      headerCustomBgColor: classic.headerCustomBgColor,
      headerTextColor: classic.headerTextColor,
      senderBubbleColor: classic.senderBubbleColor,
      receiverBubbleColor: classic.receiverBubbleColor,
      senderTextColor: classic.senderTextColor,
      receiverTextColor: classic.receiverTextColor,
      actionIconsColor: classic.actionIconsColor,
      plusButtonColor: classic.bottomIconsColor || classic.actionIconsColor,
      timestampColor: classic.timestampColor || '',
      bottomBarBgColor: classic.bottomBarBgColor || '',
      inputBgColor: classic.inputBgColor || '',
      inputBorderColor: classic.inputBorderColor || '',
      inputTextColor: classic.inputTextColor || '',
    });
  };

  const handleApplyThemePreset = (presetId: LineThemePreset) => {
    const targetId =
      presetId === 'soft-red'
        ? 'wine'
        : presetId === 'yellow-green'
        ? 'soft-sage'
        : presetId;
    const preset =
      LINE_THEME_PRESETS_FORM.find((p) => p.id === targetId) ||
      LINE_THEME_PRESETS_FORM.find((p) => p.id === presetId);
    if (!preset) {
      updateFields({ themePreset: 'custom', useCustomColors: true });
      return;
    }
    onChange({
      ...data,
      themePreset: preset.id,
      chatWallpaperColor: preset.chatWallpaperColor,
      headerCustomBgColor: preset.headerCustomBgColor,
      headerTextColor: preset.headerTextColor,
      senderBubbleColor: preset.senderBubbleColor,
      receiverBubbleColor: preset.receiverBubbleColor,
      senderTextColor: preset.senderTextColor,
      receiverTextColor: preset.receiverTextColor,
      actionIconsColor: preset.actionIconsColor,
      plusButtonColor: preset.bottomIconsColor || preset.actionIconsColor,
      timestampColor: preset.timestampColor || '',
      bottomBarBgColor: preset.bottomBarBgColor || '',
      inputBgColor: preset.inputBgColor || '',
      inputBorderColor: preset.inputBorderColor || '',
      inputTextColor: preset.inputTextColor || '',
      useCustomColors: true,
    });
  };

  const currentAutoTimeMode: AutoTimeMode = data.autoTimeMode || 'smart';

  const getAutoTime = (nextSender?: 'incoming' | 'outgoing'): string =>
    getNextAutoMessageTime(data.messages, nextSender, currentAutoTimeMode, getLineCurrentTime(), data.autoTimeStep ?? 1);

  const handleAutoSequenceAll = (startTime?: string) => {
    const firstValid = messages.find((m) => m && m.time);
    const baseTime = startTime || firstValid?.time || getLastMessageTime(messages, getLineCurrentTime());
    const updated = autoSequenceMessageTimes(
      messages,
      baseTime,
      currentAutoTimeMode === 'same' ? 'step_1' : currentAutoTimeMode,
      data.autoTimeStep ?? 1,
      0
    );
    updateField('messages', updated);
  };

  const handleSyncToCurrentClock = () => {
    const nowTime = getCurrentChatTime('.');
    const updated = autoSequenceMessageTimes(
      messages,
      nowTime,
      currentAutoTimeMode,
      data.autoTimeStep ?? 1,
      0
    );
    updateField('messages', updated);
  };

  const handleUpdateTimeWithCascade = (index: number, newTime: string) => {
    const updated = cascadeMessageTime(messages, index, newTime, false, currentAutoTimeMode);
    updateField('messages', updated);
  };

  const handleApplyTimeToDownstream = (index: number, modeOverride?: AutoTimeMode) => {
    const currentMsgTime = messages[index]?.time || getAutoTime();
    const updated = applyTimeToDownstream(
      messages,
      index,
      currentMsgTime,
      modeOverride || currentAutoTimeMode,
      data.autoTimeStep ?? 1
    );
    updateField('messages', updated);
  };

  const handleAddMessage = (
    sender: 'incoming' | 'outgoing' | 'system',
    type: LineMessageType = 'text'
  ) => {
    const autoTime = sender === 'system' ? '' : getAutoTime(sender);
    const lastIncoming =
      sender === 'incoming' && data.isGroupChat
        ? [...messages].reverse().find((m) => m.sender === 'incoming' && m.senderName)
        : undefined;
    const newMessage: LineChatMessage = {
      id: 'line-msg-' + Date.now(),
      sender,
      type,
      senderName: data.isGroupChat && sender === 'incoming' ? lastIncoming?.senderName : undefined,
      senderAvatar: data.isGroupChat && sender === 'incoming' ? lastIncoming?.senderAvatar : undefined,
      senderColor: data.isGroupChat && sender === 'incoming' ? lastIncoming?.senderColor : undefined,
      text: '',
      imageUrl: '',
      stickerUrl: '',
      voiceDuration: undefined,
      fileName: undefined,
      fileSize: undefined,
      fileExtension: undefined,
      locationType: type === 'location' ? 'pinned' : undefined,
      locationName: type === 'location' ? '' : undefined,
      locationAddress: type === 'location' ? '' : undefined,
      locationUntil: type === 'location' ? '' : undefined,
      viewOnceOpened: type === 'view_once' ? false : undefined,
      time: autoTime,
      isRead: true,
      readText: data.readTextLabel || '',
    };
    updateField('messages', [...messages, newMessage]);
  };

  const handleUpdateMessage = (index: number, updatedField: Partial<LineChatMessage>) => {
    const updatedMsgs = [...messages];
    updatedMsgs[index] = { ...updatedMsgs[index], ...updatedField };
    updateField('messages', updatedMsgs);
  };

  const handleRemoveMessage = (index: number) => {
    const updatedMsgs = messages.filter((_, i) => i !== index);
    updateField('messages', updatedMsgs);
  };

  const handleMoveMessage = (index: number, direction: 'up' | 'down') => {
    const msgs = [...messages];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= msgs.length) return;
    const temp = msgs[index];
    msgs[index] = msgs[targetIndex];
    msgs[targetIndex] = temp;
    updateField('messages', msgs);
  };

  return (
    <div className="space-y-4 text-slate-800 dark:text-slate-200">
      <CharacterSelector
        characters={characters}
        activeCharacterId={activeCharacterId}
        onSelect={onSelectCharacter}
        onSaveCurrent={onSaveCharacter}
        onDeleteCharacter={onDeleteCharacter}
        onRenameCharacter={onRenameCharacter}
        addLabel={isId ? '+ Tambah Folder' : '+ Add Folder'}
      />

      <FormCategoryTabs
        activeTab={activeTab}
        onChange={setActiveTab}
        tabs={[
          {
            id: 'messages',
            label: isId ? 'Pesan' : 'Messages',
            icon: <MessageSquare className="w-3.5 h-3.5" />,
            count: messages.length,
          },
          {
            id: 'header',
            label: isId ? 'Header & Stiker' : 'Header & Stickers',
            icon: <User className="w-3.5 h-3.5" />,
          },
          {
            id: 'theme',
            label: isId ? 'Tema & Tata Letak' : 'Theme & Layout',
            icon: <Palette className="w-3.5 h-3.5" />,
          },
        ]}
      />

      {activeTab === 'messages' && (
        <FormSectionCard
          title={isId ? `Pesan Chat (${messages.length})` : `Chat Messages (${messages.length})`}
          icon={<MessageSquare className="w-3.5 h-3.5" />}
          rightSlot={
            messages.length > 0 ? (
              <FormCollapseAllButton allCollapsed={allCollapsed} onToggle={toggleCollapseAll} isId={isId} />
            ) : undefined
          }
        >
          <ChatFormQuickAddBar
            isDark={isEditorDark}
            leftLabel={isId ? 'Kamu' : 'You'}
            rightLabel={isId ? 'Saya' : 'Me'}
            items={[
              { id: 'text', label: isId ? 'Pesan' : 'Message', bg: '#06C755', icon: <MessageSquare className="w-4.5 h-4.5" /> },
              { id: 'image', label: isId ? 'Foto' : 'Photo', bg: '#2563eb', icon: <ImageIcon className="w-4.5 h-4.5" /> },
              { id: 'sticker', label: isId ? 'Stiker' : 'Sticker', bg: '#ec4899', icon: <Smile className="w-4.5 h-4.5" /> },
              { id: 'voice_note', label: isId ? 'Suara' : 'Voice', bg: '#0d9488', icon: <Mic className="w-4.5 h-4.5" /> },
              { id: 'view_once', label: isId ? 'Lihat 1x' : 'View 1x', bg: '#7c3aed', icon: <QuickAddViewOnceIcon /> },
              { id: 'document', label: isId ? 'File' : 'Document', bg: '#4f46e5', icon: <FileText className="w-4.5 h-4.5" /> },
              { id: 'location', label: isId ? 'Lokasi' : 'Location', bg: '#10b981', icon: <MapPin className="w-4.5 h-4.5" /> },
              { id: 'voice_call', label: isId ? 'Panggilan' : 'Call', bg: '#059669', icon: <QuickAddCallIcon /> },
              { id: 'video_call', label: 'Video Call', bg: '#64748b', icon: <QuickAddVideoCallIcon bg="#64748b" /> },
              { id: 'missed_voice_call', label: isId ? 'Tak Terjawab' : 'Missed', bg: '#e11d48', icon: <QuickAddMissedCallIcon /> },
              { id: 'missed_video_call', label: isId ? 'Vid Tak Terjawab' : 'Missed Vid', bg: '#dc2626', icon: <QuickAddMissedVideoIcon bg="#dc2626" /> },
              { id: 'date_divider', label: isId ? 'Tanggal' : 'Date', bg: '#059669', icon: <Calendar className="w-4.5 h-4.5" />, requiresSide: false },
            ]}
            onAdd={(id, side) => {
              if (id === 'date_divider') {
                handleAddMessage('system', 'date_divider');
                return;
              }
              handleAddMessage(side, id as LineMessageType);
            }}
          />

          <div className="p-2.5 rounded-xl border bg-purple-50/60 dark:bg-purple-950/30 border-purple-200/80 dark:border-purple-900/60 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-black uppercase tracking-wider text-purple-700 dark:text-purple-300 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                <span>{isId ? 'Auto Jam:' : 'Auto Time:'}</span>
              </span>
              <div className="inline-flex rounded-lg p-0.5 bg-white dark:bg-slate-800 border border-purple-200 dark:border-purple-800">
                {([
                  { id: 'smart', label: isId ? 'Cerdas (+1m)' : 'Smart (+1m)' },
                  { id: 'step_1', label: isId ? '+1 Menit' : '+1 Min' },
                  { id: 'same', label: isId ? 'Jam Sama' : 'Same Time' },
                ] as const).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => updateField('autoTimeMode', opt.id)}
                    className={`px-2 py-1 text-[10px] font-bold rounded-md transition-all cursor-pointer ${
                      currentAutoTimeMode === opt.id
                        ? 'bg-purple-600 text-white'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-purple-50 dark:hover:bg-slate-700'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleAutoSequenceAll()}
                className="px-2.5 py-1 text-[10px] font-bold bg-purple-600 hover:bg-purple-700 text-white rounded-lg cursor-pointer transition-colors flex items-center gap-1"
              >
                <Sparkles className="w-3 h-3" />
                <span>{isId ? 'Urutkan Jam' : 'Auto Sequence'}</span>
              </button>
              <button
                type="button"
                onClick={handleSyncToCurrentClock}
                className="px-2.5 py-1 text-[10px] font-bold bg-white dark:bg-slate-800 hover:bg-purple-50 dark:hover:bg-slate-700 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 rounded-lg cursor-pointer transition-colors flex items-center gap-1"
              >
                <Clock className="w-3 h-3" />
                <span>{isId ? 'Jam Sekarang' : 'Now'}</span>
              </button>
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    const next = messages.map((msg) => {
                      const msgType = msg.type || (msg.stickerUrl ? 'sticker' : msg.imageUrl ? 'image' : 'text');
                      if (
                        msg.sender === 'system' ||
                        msgType === 'date_divider' ||
                        msgType === 'system'
                      ) {
                        return msg;
                      }
                      return {
                        ...msg,
                        sender: (msg.sender === 'outgoing' ? 'incoming' : 'outgoing') as 'incoming' | 'outgoing',
                      };
                    });
                    updateField('messages', next);
                  }}
                  className="px-2.5 py-1 text-[10px] font-bold bg-white dark:bg-slate-800 hover:bg-purple-50 dark:hover:bg-slate-700 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 rounded-lg cursor-pointer transition-colors flex items-center gap-1"
                  title={isId ? 'Tukar posisi kanan/kiri khusus bubble chat (mirror)' : 'Flip sender position (mirror chat bubbles only)'}
                >
                  <ArrowLeftRight className="w-3 h-3" />
                  <span>{isId ? 'Mirror Bubble' : 'Flip Sender'}</span>
                </button>
              )}
            </div>
          </div>

          <div className="space-y-2.5 pt-1">
            {messages.length === 0 ? (
              <div className="text-center py-6 text-slate-500 dark:text-slate-400 text-xs border border-dashed border-slate-200 dark:border-slate-700 rounded-xl">
                {isId
                  ? 'Belum ada pesan dalam alur obrolan. Klik + Kamu (Kiri), + Saya (Kanan), atau pilih Stiker di atas.'
                  : 'No messages in chat flow yet. Click + You (Left), + Me (Right), or pick a Sticker above.'}
              </div>
            ) : (
              messages.map((msg, index) => {
                const key = msg.id || String(index);
                const isCollapsed = Boolean(collapsedMsgIds[key]);
                return (
                  <LineMessageCard
                    key={key}
                    msg={msg}
                    index={index}
                    total={messages.length}
                    data={data}
                    isId={isId}
                    isCollapsed={isCollapsed}
                    isSenderPanelOpenByUser={openSenderNameIds[key]}
                    groupMemberChips={groupMemberChips}
                    customStickers={customStickers}
                    onToggleCollapse={() => setCollapsedMsgIds((p) => ({ ...p, [key]: !isCollapsed }))}
                    onSetSenderPanelOpen={(checked) => setOpenSenderNameIds((prev) => ({ ...prev, [key]: checked }))}
                    onUpdateMessage={handleUpdateMessage}
                    onRemoveMessage={handleRemoveMessage}
                    onMoveMessage={handleMoveMessage}
                    onUpdateTimeWithCascade={handleUpdateTimeWithCascade}
                    onApplyTimeToDownstream={handleApplyTimeToDownstream}
                  />
                );
              })
            )}
          </div>
        </FormSectionCard>
      )}

      {activeTab === 'header' && (
        <LineHeaderStickersTab
          data={data}
          messages={messages}
          isId={isId}
          updateField={updateField}
          updateFields={updateFields}
          openSenderNameIds={openSenderNameIds}
          setOpenSenderNameIds={setOpenSenderNameIds}
          customStickers={customStickers}
          isStickerAdminUnlocked={isStickerAdminUnlocked}
          setIsStickerAdminUnlocked={setIsStickerAdminUnlocked}
          showStickerManager={showStickerManager}
          setShowStickerManager={setShowStickerManager}
          showPinModal={showPinModal}
          setShowPinModal={setShowPinModal}
          directStickerName={directStickerName}
          setDirectStickerName={setDirectStickerName}
          directStickerUrl={directStickerUrl}
          setDirectStickerUrl={setDirectStickerUrl}
          showBatchModal={showBatchModal}
          setShowBatchModal={setShowBatchModal}
          batchStickerText={batchStickerText}
          setBatchStickerText={setBatchStickerText}
          fileInputRef={fileInputRef}
          isSyncingGDrive={isSyncingGDrive}
          gdriveSyncStatus={gdriveSyncStatus}
          onSyncGoogleDrive={() => handleSyncGoogleDrive()}
          onStickerIconClick={handleStickerIconClick}
          onAddDirectSticker={handleAddDirectSticker}
          onImportBatchUrls={handleImportBatchUrls}
          onResetDefaultStickers={handleResetDefaultStickers}
          onUploadLocalStickers={handleUploadLocalStickers}
          onDeleteSticker={handleDeleteSticker}
        />
      )}

      {activeTab === 'theme' && (
        <LineThemeTab
          data={data}
          isId={isId}
          onChange={onChange}
          updateField={updateField}
          updateFields={updateFields}
          isThemeCustomizationOpen={isThemeCustomizationOpen}
          showFineTuneColors={showFineTuneColors}
          setShowFineTuneColors={setShowFineTuneColors}
          onToggleThemeCustomization={handleToggleThemeCustomization}
          onApplyThemePreset={handleApplyThemePreset}
          onResetCustomColors={handleResetCustomColors}
        />
      )}

      <SaveProfileButton onSave={onSaveProfile} />
    </div>
  );
};
