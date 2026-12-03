import React, { useMemo, useState } from 'react';
import {
  CharacterPreset,
  TikTokDMConversation,
  TikTokDMData,
  TikTokDMMessage,
  TikTokDMMessageType,
} from '../../types';
import { CharacterSelector, SaveProfileButton } from '../../components/FormControls';
import { InstagramDMPreset } from '../../data/instagramPresets';
import {
  FormSectionTabs,
  FormSectionCard,
  FormCollapseAllButton,
} from '../../components/FormSectionUI';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import {
  Ban,
  Calendar,
  FileText,
  Image as ImageIcon,
  Info,
  Keyboard,
  MapPin,
  MessageSquare,
  Mic,
  Palette,
  Smile,
  User,
  Users,
  Video,
} from 'lucide-react';
import {
  ChatFormQuickAddBar,
  QuickAddCallIcon,
  QuickAddMissedCallIcon,
  QuickAddMissedVideoIcon,
  QuickAddVideoCallIcon,
  QuickAddViewOnceIcon,
} from '../../components/ChatFormQuickAddBar';
import {
  generateVoiceBars,
  getNormalizedTikTokDM,
  patchActiveTikTokConversation,
} from '../../utils/tiktokDmHelpers';
import {
  ALL_TIKTOK_PRESETS,
  getDeterministicMemberColor,
  getTikTokUserStorageKey,
} from './tiktok-dm/TikTokDMThemePresets';
import { TikTokDMMessageCard } from './tiktok-dm/TikTokDMMessageCard';
import { TikTokDMHeaderTab } from './tiktok-dm/TikTokDMHeaderTab';
import { TikTokDMThemeTab } from './tiktok-dm/TikTokDMThemeTab';

interface Props {
  data: TikTokDMData;
  onChange: (updated: TikTokDMData) => void;
  characters?: CharacterPreset[];
  activeCharacterId?: string;
  onSaveCharacter?: () => void;
  onSaveProfile?: () => void;
  onSelectCharacter?: (char: CharacterPreset) => void;
  onDeleteCharacter?: (id: string) => void;
  onRenameCharacter?: (id: string, newName: string) => void;
}

export const TikTokDMForm: React.FC<Props> = ({
  data,
  onChange,
  characters = [],
  activeCharacterId,
  onSaveCharacter,
  onSaveProfile,
  onSelectCharacter,
  onDeleteCharacter,
  onRenameCharacter,
}) => {
  const { isDark } = useTheme();
  const { isId, t } = useLanguage();
  const safeData = data || ({} as TikTokDMData);

  const [activeTab, setActiveTab] = useState<'messages' | 'header' | 'theme'>('messages');
  const [collapsedMsgIds, setCollapsedMsgIds] = useState<Record<string, boolean>>({});
  const [openSenderNameIds, setOpenSenderNameIds] = useState<Record<string, boolean>>({});
  const [showFineTuneColors, setShowFineTuneColors] = useState(false);

  const [savedCustomThemes, setSavedCustomThemes] = useState<InstagramDMPreset[]>(() => {
    try {
      const stored = localStorage.getItem(getTikTokUserStorageKey());
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });
  const [newThemeName, setNewThemeName] = useState('');
  const [saveSuccessMsg, setSaveSuccessMsg] = useState(false);

  const { activeConversation } = useMemo(
    () => getNormalizedTikTokDM(safeData),
    [safeData]
  );

  const activeMessages = activeConversation.messages || [];
  const isGroupChat = Boolean(activeConversation.isGroupChat ?? safeData.isGroupChat);
  const groupMembersStr = activeConversation.groupMembers ?? safeData.groupMembers ?? '';
  const groupAvatars = activeConversation.groupAvatars || safeData.groupAvatars || [];
  const groupSenderNameMode =
    activeConversation.groupSenderNameMode || safeData.groupSenderNameMode || 'auto';
  const verifiedValue = activeConversation.verified ?? safeData.verified ?? 'none';

  const groupMemberChips = useMemo(() => {
    const map = new Map<string, { name: string; color: string; avatar?: string }>();
    const addMember = (raw: string, preferredColor?: string, preferredAvatar?: string) => {
      const name = raw.trim();
      if (!name) return;
      const low = name.toLowerCase();
      if (low === 'you' || low === 'aku' || low === 'me' || low === 'kamu') return;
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
    activeMessages.forEach((m) => {
      if (m.senderName) addMember(m.senderName, m.senderColor, m.senderAvatar);
    });
    groupMembersStr.split(',').forEach((p) => addMember(p));
    return Array.from(map.values());
  }, [activeMessages, groupMembersStr]);

  const allMsgsCollapsed =
    activeMessages.length > 0 &&
    activeMessages.every((m, idx) => Boolean(collapsedMsgIds[m.id || String(idx)]));
  const toggleCollapseAllMsgs = () => {
    const next: Record<string, boolean> = {};
    const target = !allMsgsCollapsed;
    activeMessages.forEach((m, idx) => {
      next[m.id || String(idx)] = target;
    });
    setCollapsedMsgIds(next);
  };

  const updateField = <K extends keyof TikTokDMData>(
    field: K,
    value: TikTokDMData[K]
  ) => {
    onChange({ ...safeData, [field]: value });
  };

  const updateFields = (patch: Partial<TikTokDMData>) => {
    onChange({ ...safeData, ...patch });
  };

  const updateActiveConv = (
    convPatch: Partial<TikTokDMConversation>,
    topPatch?: Partial<TikTokDMData>
  ) => {
    onChange(patchActiveTikTokConversation(safeData, convPatch, topPatch));
  };

  const handleAddMessage = (
    type: TikTokDMMessageType,
    sender: 'them' | 'me' = safeData.composerSender || 'them'
  ) => {
    const lastIncoming =
      sender === 'them' && isGroupChat
        ? [...activeMessages].reverse().find((m) => m.sender === 'them' && m.senderName)
        : undefined;

    const newMsg: TikTokDMMessage = {
      id: `tt-msg-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      sender,
      type,
      messageStatus: 'none',
      senderName: isGroupChat && sender === 'them' ? lastIncoming?.senderName : undefined,
      senderAvatar: isGroupChat && sender === 'them' ? lastIncoming?.senderAvatar : undefined,
      senderColor: isGroupChat && sender === 'them' ? lastIncoming?.senderColor : undefined,
    };

    if (type === 'text') {
      newMsg.text = '';
      newMsg.time = '';
      newMsg.isReply = false;
      newMsg.replySender = '';
      newMsg.replyText = '';
    } else if (type === 'system') {
      newMsg.text = '';
    } else if (type === 'timestamp') {
      newMsg.timestamp = '';
    } else if (type === 'video') {
      newMsg.shareLabel = '';
      newMsg.showShareLabel = true;
      newMsg.videoCreatorUsername = '';
      newMsg.videoThumbnail = '';
      newMsg.videoCreatorAvatar = '';
      newMsg.videoCaption = '';
    } else if (type === 'video_message') {
      newMsg.mediaUrl = '';
      newMsg.videoDuration = '';
      newMsg.mediaWidth = 205;
      newMsg.caption = '';
    } else if (type === 'voice') {
      newMsg.voiceDuration = '';
      newMsg.voiceBars = generateVoiceBars(Date.now());
    } else if (type === 'profile') {
      newMsg.profileName = '';
      newMsg.profileHandle = '';
      newMsg.profileAvatar = '';
      newMsg.profileGridImages = ['', '', ''];
    } else if (type === 'sticker' || type === 'gif') {
      newMsg.text = type === 'sticker' ? '😂' : '';
      newMsg.mediaUrl = '';
      newMsg.mediaWidth = 148;
      newMsg.caption = '';
    } else if (type === 'image') {
      newMsg.mediaUrl = '';
      newMsg.mediaWidth = 200;
      newMsg.caption = '';
    } else if (
      type === 'call' ||
      type === 'video_call' ||
      type === 'missed_call' ||
      type === 'missed_video_call'
    ) {
      newMsg.text = '';
    } else if (type === 'view_once') {
      newMsg.viewOnceOpened = false;
      newMsg.text = '';
    } else if (type === 'document') {
      newMsg.fileName = '';
      newMsg.fileSize = '';
      newMsg.fileExtension = '';
    } else if (type === 'location') {
      newMsg.locationType = 'pinned';
      newMsg.locationName = '';
      newMsg.locationAddress = '';
      newMsg.locationUntil = '';
    } else if (type === 'deleted') {
      newMsg.isRecalled = true;
      newMsg.text = '';
    } else if (type === 'typing') {
      newMsg.sender = 'them';
    }

    updateActiveConv({ messages: [...activeMessages, newMsg] });
  };

  const handleUpdateMessage = (
    index: number,
    patch: Partial<TikTokDMMessage>
  ) => {
    const list = [...activeMessages];
    list[index] = { ...list[index], ...patch };
    updateActiveConv({ messages: list });
  };

  const handleDeleteMessage = (index: number) => {
    const list = activeMessages.filter((_, idx) => idx !== index);
    updateActiveConv({ messages: list });
  };

  const handleMoveMessage = (index: number, direction: 'up' | 'down') => {
    const list = [...activeMessages];
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= list.length) return;
    [list[index], list[targetIdx]] = [list[targetIdx], list[index]];
    updateActiveConv({ messages: list });
  };

  const currentThemeMode =
    safeData.themeMode || (safeData.themePreset === 'dark' ? 'dark' : 'light');
  const isCustomThemeActive = Boolean(safeData.useCustomColors);

  const handleSaveCustomTheme = () => {
    const trimmed = newThemeName.trim();
    if (!trimmed) return;

    const newPreset: InstagramDMPreset = {
      id: 'tt-custom-' + Date.now(),
      name: trimmed,
      description: isId ? 'Tema Kustom Tersimpan' : 'Custom Saved Theme',
      bgGradient:
        safeData.backgroundColor || (currentThemeMode === 'dark' ? '#0E0E10' : '#FFFFFF'),
      outgoingBg: safeData.chatBubbleMeColor || '#0095F6',
      incomingBg:
        safeData.chatBubbleThemColor ||
        (currentThemeMode === 'dark' ? '#262629' : '#F1F1F2'),
      headerBg:
        safeData.customHeaderBg || (currentThemeMode === 'dark' ? '#0E0E10' : '#FFFFFF'),
      pillBg:
        safeData.customPillBg || (currentThemeMode === 'dark' ? '#1F1F23' : '#F1F1F2'),
      iconColor:
        safeData.customIconColor || (currentThemeMode === 'dark' ? '#FFFFFF' : '#161823'),
      textColor:
        safeData.chatBubbleMeTextColor ||
        safeData.chatBubbleThemTextColor ||
        (currentThemeMode === 'dark' ? '#FFFFFF' : '#161823'),
      secondaryTextColor:
        safeData.customSecondaryTextColor ||
        (currentThemeMode === 'dark' ? '#a1a1aa' : '#6E717C'),
      themeMode: currentThemeMode,
    };

    const updated = [newPreset, ...savedCustomThemes];
    setSavedCustomThemes(updated);
    try {
      localStorage.setItem(getTikTokUserStorageKey(), JSON.stringify(updated));
    } catch {}

    setNewThemeName('');
    setSaveSuccessMsg(true);
    setTimeout(() => setSaveSuccessMsg(false), 2500);
    updateFields({
      activeThemePreset: newPreset.id,
      activeThemeName: newPreset.name,
    });
  };

  const handleDeleteCustomTheme = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const filtered = savedCustomThemes.filter((theme) => theme.id !== id);
    setSavedCustomThemes(filtered);
    try {
      localStorage.setItem(getTikTokUserStorageKey(), JSON.stringify(filtered));
    } catch {}
  };

  const handleResetColors = () => {
    updateFields({
      backgroundColor: '',
      chatBubbleMeColor: '',
      chatBubbleMeTextColor: '',
      chatBubbleThemColor: '',
      chatBubbleThemTextColor: '',
      customHeaderBg: '',
      customHeaderTextColor: '',
      customIconColor: '',
      customPillBg: '',
      customSecondaryTextColor: '',
    });
  };

  const handleApplyPresetTheme = (presetId: string, customPreset?: InstagramDMPreset) => {
    if (customPreset) {
      updateFields({
        useCustomColors: true,
        activeThemePreset: customPreset.id,
        activeThemeName: customPreset.name,
        themePreset: customPreset.id,
        themeMode: customPreset.themeMode || 'light',
        backgroundColor: customPreset.bgGradient,
        chatBubbleMeColor: customPreset.outgoingBg,
        chatBubbleMeTextColor: customPreset.textColor,
        chatBubbleThemColor: customPreset.incomingBg,
        chatBubbleThemTextColor: customPreset.textColor,
        customHeaderBg: customPreset.headerBg,
        customHeaderTextColor: customPreset.textColor,
        customIconColor: customPreset.iconColor,
        customPillBg: customPreset.pillBg || customPreset.headerBg,
        customSecondaryTextColor: customPreset.secondaryTextColor,
      });
      return;
    }

    const preset =
      ALL_TIKTOK_PRESETS.find((p) => p.id === presetId) || ALL_TIKTOK_PRESETS[0];

    updateFields({
      useCustomColors: true,
      activeThemePreset: preset.id,
      activeThemeName: preset.name,
      themePreset: preset.id,
      themeMode: preset.themeMode,
      backgroundColor: preset.bgGradient,
      chatBubbleMeColor: preset.outgoingBg,
      chatBubbleMeTextColor: preset.outgoingText,
      chatBubbleThemColor: preset.incomingBg,
      chatBubbleThemTextColor: preset.incomingText,
      customHeaderBg: preset.headerBg,
      customHeaderTextColor: preset.headerText,
      customIconColor: preset.iconColor,
      customPillBg: preset.pillBg,
      customSecondaryTextColor: preset.secondaryTextColor,
    });
  };

  const handleToggleCustomTheme = (enabled: boolean) => {
    if (enabled) {
      handleApplyPresetTheme(safeData.activeThemePreset || ALL_TIKTOK_PRESETS[0].id);
    } else {
      updateFields({
        useCustomColors: false,
        themePreset: currentThemeMode === 'dark' ? 'dark' : 'light',
      });
    }
  };

  const lastOutgoingIdx = activeMessages.reduce(
    (acc, m, idx) => (m.sender === 'me' && m.type !== 'system' && m.type !== 'timestamp' ? idx : acc),
    -1
  );

  return (
    <div className="space-y-4">
      <CharacterSelector
        characters={characters}
        activeCharacterId={activeCharacterId}
        onSelectCharacter={onSelectCharacter}
        onSaveCharacter={onSaveCharacter}
        onDeleteCharacter={onDeleteCharacter}
        onRenameCharacter={onRenameCharacter}
        addLabel={isId ? '+ Tambah Folder' : '+ Add Folder'}
      />

      <FormSectionTabs
        activeTab={activeTab}
        onChange={setActiveTab}
        tabs={[
          {
            id: 'messages',
            label: isId ? 'Pesan' : 'Messages',
            icon: <MessageSquare className="w-3.5 h-3.5" />,
            count: activeMessages.length,
          },
          {
            id: 'header',
            label: isId ? 'Profil & Mode' : 'Profile & Modes',
            icon: <Users className="w-3.5 h-3.5" />,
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
          title={
            isId
              ? `Pesan Chat (${activeMessages.length})`
              : `Chat Messages (${activeMessages.length})`
          }
          icon={<MessageSquare className="w-3.5 h-3.5" />}
          rightSlot={
            activeMessages.length > 0 ? (
              <FormCollapseAllButton
                allCollapsed={allMsgsCollapsed}
                onToggle={toggleCollapseAllMsgs}
                isId={isId}
              />
            ) : undefined
          }
        >
          <ChatFormQuickAddBar
            isDark={isDark}
            leftLabel={isId ? 'Kamu' : 'You'}
            rightLabel={isId ? 'Aku' : 'Me'}
            items={[
              { id: 'text', label: isId ? 'Pesan' : 'Message', bg: '#FE2C55', icon: <MessageSquare className="w-4.5 h-4.5" /> },
              { id: 'image', label: isId ? 'Foto' : 'Photo', bg: '#2563eb', icon: <ImageIcon className="w-4.5 h-4.5" /> },
              { id: 'video_message', label: isId ? 'Pesan Video' : 'Video Msg', bg: '#0ea5e9', icon: <Video className="w-4.5 h-4.5" /> },
              { id: 'voice', label: isId ? 'Suara' : 'Voice', bg: '#9333ea', icon: <Mic className="w-4.5 h-4.5" /> },
              { id: 'video', label: 'TikTok', bg: '#14b8a6', icon: <Video className="w-4.5 h-4.5" /> },
              { id: 'sticker', label: isId ? 'Stiker' : 'Sticker', bg: '#ec4899', icon: <Smile className="w-4.5 h-4.5" /> },
              { id: 'profile', label: isId ? 'Profil' : 'Profile', bg: '#0284c7', icon: <User className="w-4.5 h-4.5" /> },
              { id: 'view_once', label: isId ? 'Sekali Lihat' : 'View 1x', bg: '#7c3aed', icon: <QuickAddViewOnceIcon /> },
              { id: 'document', label: isId ? 'File' : 'Document', bg: '#4f46e5', icon: <FileText className="w-4.5 h-4.5" /> },
              { id: 'location', label: isId ? 'Lokasi' : 'Location', bg: '#10b981', icon: <MapPin className="w-4.5 h-4.5" /> },
              { id: 'call', label: isId ? 'Panggilan' : 'Call', bg: '#059669', icon: <QuickAddCallIcon /> },
              { id: 'video_call', label: isId ? 'Video Call' : 'Video Call', bg: '#64748b', icon: <QuickAddVideoCallIcon bg="#64748b" /> },
              { id: 'missed_call', label: isId ? 'Tak Terjawab' : 'Missed', bg: '#e11d48', icon: <QuickAddMissedCallIcon /> },
              { id: 'missed_video_call', label: isId ? 'Video Tak Terjawab' : 'Missed Vid', bg: '#dc2626', icon: <QuickAddMissedVideoIcon bg="#dc2626" /> },
              { id: 'typing', label: isId ? 'Mengetik' : 'Typing', bg: '#475569', icon: <Keyboard className="w-4.5 h-4.5" />, requiresSide: false },
              { id: 'deleted', label: isId ? 'Batalkan Kirim' : 'Unsent', bg: '#6b7280', icon: <Ban className="w-4.5 h-4.5" /> },
              { id: 'timestamp', label: isId ? 'Tanggal' : 'Date', bg: '#059669', icon: <Calendar className="w-4.5 h-4.5" />, requiresSide: false },
              { id: 'system', label: isId ? 'Sistem' : 'System', bg: '#d97706', icon: <Info className="w-4.5 h-4.5" />, requiresSide: false },
            ]}
            onAdd={(id, side) => {
              const tiktokSide: 'me' | 'them' =
                id === 'timestamp' || id === 'system' || id === 'typing'
                  ? 'them'
                  : side === 'incoming'
                    ? 'them'
                    : 'me';
              handleAddMessage(id as TikTokDMMessageType, tiktokSide);
            }}
          />

          <div className="space-y-2.5 pt-1">
            {activeMessages.length === 0 && (
              <div className="py-8 text-center text-xs text-slate-500 dark:text-slate-400 border border-dashed rounded-xl border-slate-200 dark:border-slate-700">
                {isId
                  ? 'Belum ada pesan. Tambahkan pesan di atas atau ketik langsung di bilah input preview.'
                  : 'No messages yet. Add messages above or type directly in the preview input bar.'}
              </div>
            )}

            {activeMessages.map((msg, idx) => {
              const key = msg.id || String(idx);
              const isCollapsed = Boolean(collapsedMsgIds[key]);
              return (
                <TikTokDMMessageCard
                  key={key}
                  msg={msg}
                  idx={idx}
                  total={activeMessages.length}
                  activeMessages={activeMessages}
                  safeData={safeData}
                  isId={isId}
                  isGroupChat={isGroupChat}
                  groupSenderNameMode={groupSenderNameMode}
                  groupMemberChips={groupMemberChips}
                  lastOutgoingIdx={lastOutgoingIdx}
                  isCollapsed={isCollapsed}
                  isSenderPanelOpen={Boolean(openSenderNameIds[key])}
                  onToggleCollapse={() =>
                    setCollapsedMsgIds((p) => ({ ...p, [key]: !isCollapsed }))
                  }
                  onToggleSenderPanel={(checked) =>
                    setOpenSenderNameIds((p) => ({ ...p, [key]: checked }))
                  }
                  onUpdateMessage={handleUpdateMessage}
                  onMoveMessage={handleMoveMessage}
                  onDeleteMessage={handleDeleteMessage}
                  onUpdateActiveConv={updateActiveConv}
                />
              );
            })}
          </div>
        </FormSectionCard>
      )}

      {activeTab === 'header' && (
        <TikTokDMHeaderTab
          safeData={safeData}
          activeConversation={activeConversation}
          activeMessages={activeMessages}
          lastOutgoingIdx={lastOutgoingIdx}
          isId={isId}
          isGroupChat={isGroupChat}
          groupMembersStr={groupMembersStr}
          groupAvatars={groupAvatars}
          groupSenderNameMode={groupSenderNameMode}
          verifiedValue={verifiedValue}
          onUpdateField={updateField}
          onUpdateActiveConv={updateActiveConv}
        />
      )}

      {activeTab === 'theme' && (
        <TikTokDMThemeTab
          safeData={safeData}
          isId={isId}
          t={t}
          currentThemeMode={currentThemeMode}
          isCustomThemeActive={isCustomThemeActive}
          savedCustomThemes={savedCustomThemes}
          newThemeName={newThemeName}
          setNewThemeName={setNewThemeName}
          saveSuccessMsg={saveSuccessMsg}
          showFineTuneColors={showFineTuneColors}
          setShowFineTuneColors={setShowFineTuneColors}
          onUpdateField={updateField}
          onUpdateFields={updateFields}
          onChangeData={onChange}
          onToggleCustomTheme={handleToggleCustomTheme}
          onApplyPresetTheme={handleApplyPresetTheme}
          onSaveCustomTheme={handleSaveCustomTheme}
          onDeleteCustomTheme={handleDeleteCustomTheme}
          onResetColors={handleResetColors}
        />
      )}

      {onSaveProfile && <SaveProfileButton onSave={onSaveProfile} />}
    </div>
  );
};

