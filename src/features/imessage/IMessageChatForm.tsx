import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowLeftRight,
  Ban,
  Calendar,
  Clock,
  FileText,
  Image as ImageIcon,
  Keyboard,
  MapPin,
  MessageSquare,
  Mic,
  Palette,
  Smile,
  Sparkles,
  User,
} from 'lucide-react';
import { IMessageChatData, IMessageItem, CharacterPreset } from '../../types';
import { CharacterSelector, SaveProfileButton } from '../../components/FormControls';
import { ImageCropperModal } from '../../components/ImageCropperModal';
import { IMESSAGE_CHAT_PRESETS, IMessagePresetTheme } from '../../data/imessagePresets';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import { createSafeObjectURL, isBlobUrl, revokeSafeObjectURL } from '../../utils/imageManager';
import { registerOriginalImage } from '../../utils/imageRegistry';
import {
  AutoTimeMode,
  autoSequenceMessageTimes,
  getCurrentChatTime,
  getNextAutoMessageTime,
} from '../../utils/chatTimeUtils';
import { FormCollapseAllButton, FormSectionCard, FormSectionTabs } from '../../components/FormSectionUI';
import {
  ChatFormQuickAddBar,
  QuickAddCallIcon,
  QuickAddMissedCallIcon,
  QuickAddMissedVideoIcon,
  QuickAddVideoCallIcon,
  QuickAddViewOnceIcon,
} from '../../components/ChatFormQuickAddBar';
import { IMessageMessageCard } from './imessage/IMessageMessageCard';
import { IMessageHeaderTab } from './imessage/IMessageHeaderTab';
import { IMessageThemeTab } from './imessage/IMessageThemeTab';

interface Props {
  data: IMessageChatData;
  onChange: (updated: IMessageChatData) => void;
  characters?: CharacterPreset[];
  activeCharacterId?: string;
  onSaveCharacter?: () => void;
  onSaveProfile?: () => void;
  onSelectCharacter?: (char: CharacterPreset) => void;
  onDeleteCharacter?: (id: string) => void;
  onRenameCharacter?: (id: string, newName: string) => void;
}

interface ComposerCropQueueItem {
  id: string;
  src: string;
  tempBlobUrl?: string | null;
  replaceIndex?: number;
}

export const IMessageChatForm: React.FC<Props> = ({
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
  const multiPhotoInputRef = useRef<HTMLInputElement>(null);
  const latestDataRef = useRef(data);
  latestDataRef.current = data;

  const [activeTab, setActiveTab] = useState<'messages' | 'header' | 'theme'>('messages');
  const [collapsedMsgIds, setCollapsedMsgIds] = useState<Record<string, boolean>>({});
  const [cropQueue, setCropQueue] = useState<ComposerCropQueueItem[]>([]);
  const [showFineTuneColors, setShowFineTuneColors] = useState(false);
  const [openSenderNameIds, setOpenSenderNameIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    return () => {
      setCropQueue((prev) => {
        prev.forEach((item) => {
          if (item.tempBlobUrl && isBlobUrl(item.tempBlobUrl)) {
            revokeSafeObjectURL(item.tempBlobUrl);
          }
        });
        return [];
      });
    };
  }, []);

  const updateField = <K extends keyof IMessageChatData>(key: K, value: IMessageChatData[K]) => {
    onChange({ ...data, [key]: value });
  };

  const messages = data.messages || [];
  const allCollapsed = messages.length > 0 && messages.every((m, i) => Boolean(collapsedMsgIds[m.id || String(i)]));

  const toggleCollapseAll = () => {
    const next: Record<string, boolean> = {};
    const target = !allCollapsed;
    messages.forEach((m, i) => {
      next[m.id || String(i)] = target;
    });
    setCollapsedMsgIds(next);
  };

  const getStagedImagesFrom = (d: IMessageChatData) =>
    (d.composerImages && d.composerImages.length > 0
      ? d.composerImages
      : d.composerImage && d.composerImage.trim() !== ''
      ? [d.composerImage]
      : []
    ).filter((u) => u && u.trim() !== '');

  const stagedComposerImages = getStagedImagesFrom(data);

  const handleBatchComposerUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files;
    if (!fileList || fileList.length === 0) return;
    const files = Array.from(fileList);
    e.target.value = '';

    const queued: ComposerCropQueueItem[] = files
      .map((file, i): ComposerCropQueueItem | null => {
        const instantUrl = createSafeObjectURL(file);
        if (!instantUrl) return null;
        registerOriginalImage(instantUrl, file);
        return {
          id: `imsg-form-crop-${Date.now()}-${i}-${Math.random().toString(36).slice(2, 7)}`,
          src: instantUrl,
          tempBlobUrl: instantUrl,
        };
      })
      .filter((x): x is ComposerCropQueueItem => Boolean(x));

    if (queued.length > 0) {
      setCropQueue((prev) => [...prev, ...queued]);
    }
  };

  const handleAdjustStagedPhoto = (idx: number, imgUrl: string) => {
    if (!imgUrl) return;
    setCropQueue((prev) => [
      ...prev,
      {
        id: `imsg-form-adjust-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        src: imgUrl,
        tempBlobUrl: null,
        replaceIndex: idx,
      },
    ]);
  };

  const handleApplyComposerCrop = (croppedUrl: string, sessionId?: string) => {
    const current = cropQueue[0];
    if (!current || (sessionId && current.id !== sessionId)) return;

    if (current.tempBlobUrl && isBlobUrl(current.tempBlobUrl)) {
      revokeSafeObjectURL(current.tempBlobUrl);
    }

    registerOriginalImage(croppedUrl, croppedUrl);

    const latest = latestDataRef.current;
    const currentStaged = getStagedImagesFrom(latest);
    const nextImages =
      current.replaceIndex !== undefined && current.replaceIndex >= 0 && current.replaceIndex < currentStaged.length
        ? currentStaged.map((img, i) => (i === current.replaceIndex ? croppedUrl : img))
        : [...currentStaged, croppedUrl];

    onChange({
      ...latest,
      composerImages: nextImages,
      composerImage: nextImages[0] || '',
    });

    setCropQueue((prev) => prev.slice(1));
  };

  const handleCancelComposerCrop = () => {
    cropQueue.forEach((item) => {
      if (item.tempBlobUrl && isBlobUrl(item.tempBlobUrl)) {
        revokeSafeObjectURL(item.tempBlobUrl);
      }
    });
    setCropQueue([]);
  };

  const handleRemoveStagedPhoto = (removeIdx: number) => {
    const nextImages = stagedComposerImages.filter((_, idx) => idx !== removeIdx);
    onChange({
      ...data,
      composerImages: nextImages,
      composerImage: nextImages[0] || '',
    });
  };

  const handleClearAllStagedPhotos = () => {
    onChange({
      ...data,
      composerImages: [],
      composerImage: '',
    });
  };

  const groupMemberChips = React.useMemo(() => {
    const map = new Map<string, { name: string; avatar?: string }>();
    (data.messages || []).forEach((m) => {
      const name = (m.senderName || '').trim();
      if (!name) return;
      const low = name.toLowerCase();
      if (low === 'you' || low === 'me') return;
      const existing = map.get(low);
      if (existing) {
        if (!existing.avatar && m.senderAvatar) existing.avatar = m.senderAvatar;
      } else {
        map.set(low, { name, avatar: m.senderAvatar || undefined });
      }
    });
    return Array.from(map.values());
  }, [data.messages]);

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
      const normalizedPresetId = data.themePreset === 'classic-dark' ? 'monochrome' : data.themePreset;
      const matched =
        IMESSAGE_CHAT_PRESETS.find((p) => p.id === normalizedPresetId) ||
        IMESSAGE_CHAT_PRESETS.find((p) => p.theme === (data.theme || 'light')) ||
        IMESSAGE_CHAT_PRESETS[0];
      onChange({
        ...data,
        useCustomColors: true,
        themePreset: matched.id,
        theme: matched.theme,
        accentColor: data.accentColor && data.useCustomColors ? data.accentColor : matched.accentColor,
        senderBubbleColor: data.senderBubbleColor && data.useCustomColors ? data.senderBubbleColor : matched.senderBubbleColor,
        receiverBubbleColor: data.receiverBubbleColor && data.useCustomColors ? data.receiverBubbleColor : matched.receiverBubbleColor,
        senderTextColor: data.senderTextColor && data.useCustomColors ? data.senderTextColor : matched.senderTextColor,
        receiverTextColor: data.receiverTextColor && data.useCustomColors ? data.receiverTextColor : matched.receiverTextColor,
        chatBackground: data.chatBackground && data.useCustomColors ? data.chatBackground : matched.chatBgColor,
        isGlassBubble: matched.isGlassBubble ?? false,
      });
    } else {
      onChange({
        ...data,
        useCustomColors: false,
      });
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

  const handleApplyPreset = (preset: IMessagePresetTheme) => {
    onChange({
      ...data,
      useCustomColors: true,
      themePreset: preset.id,
      theme: preset.theme,
      accentColor: preset.accentColor,
      senderBubbleColor: preset.senderBubbleColor,
      receiverBubbleColor: preset.receiverBubbleColor,
      senderTextColor: preset.senderTextColor,
      receiverTextColor: preset.receiverTextColor,
      isGlassBubble: preset.isGlassBubble ?? false,
      chatBackground: preset.chatBgColor,
    });
  };

  const handleResetCustomColors = () => {
    const isDarkNow = (data.theme || 'light') === 'dark';
    onChange({
      ...data,
      useCustomColors: false,
      themePreset: isDarkNow ? 'monochrome' : 'blue',
      accentColor: '#007AFF',
      senderBubbleColor: '#007AFF',
      receiverBubbleColor: isDarkNow ? 'rgba(46, 46, 48, 0.72)' : '#E9E9EB',
      senderTextColor: '#FFFFFF',
      receiverTextColor: isDarkNow ? '#FFFFFF' : '#000000',
      chatBackground: isDarkNow ? '#0E0E10' : '#FFFFFF',
    });
  };

  const handleSwitchThemeMode = (nextTheme: 'dark' | 'light') => {
    const isNextDark = nextTheme === 'dark';
    onChange({
      ...data,
      theme: nextTheme,
      useCustomColors: false,
      chatBackground: isNextDark ? '#0E0E10' : '#FFFFFF',
      senderBubbleColor: '#007AFF',
      receiverBubbleColor: isNextDark ? 'rgba(46, 46, 48, 0.72)' : '#E9E9EB',
      senderTextColor: '#FFFFFF',
      receiverTextColor: isNextDark ? '#FFFFFF' : '#000000',
    });
  };

  const currentAutoTimeMode: AutoTimeMode = data.autoTimeMode || 'smart';

  const handleAddMessage = (sender: 'me' | 'them', type: IMessageItem['type'] = 'text') => {
    const nextTime = getNextAutoMessageTime(messages, sender, currentAutoTimeMode, '15.15', data.autoTimeStep ?? 1);
    const defaultText =
      type === 'sticker'
        ? '😂'
        : type === 'text' ||
            type === 'call' ||
            type === 'video_call' ||
            type === 'missed_call' ||
            type === 'missed_video_call' ||
            type === 'view_once' ||
            type === 'deleted'
          ? ''
          : undefined;
    const lastIncoming =
      sender === 'them' && data.chatType === 'group'
        ? [...messages].reverse().find((m) => m.sender === 'them' && m.senderName)
        : undefined;
    const newMsg: IMessageItem = {
      id: 'imsg-' + Date.now(),
      sender,
      type,
      text: defaultText,
      senderName: sender === 'them' && data.chatType === 'group' ? lastIncoming?.senderName : undefined,
      senderAvatar: sender === 'them' && data.chatType === 'group' ? lastIncoming?.senderAvatar : undefined,
      time: nextTime,
      ...(type === 'image' ? { images: [], hasImages: false } : {}),
      ...(type === 'voice_note' ? { voiceDuration: '' } : {}),
      ...(type === 'view_once' ? { viewOnceOpened: false } : {}),
      ...(type === 'document' ? { fileName: '', fileSize: '', fileExtension: '' } : {}),
      ...(type === 'location' ? { locationType: 'pinned', locationName: '', locationAddress: '', locationUntil: '' } : {}),
      ...(type === 'date' ? { dateText: '' } : {}),
    };
    updateField('messages', [...messages, newMsg]);
  };

  const handleAutoSequenceAll = (startTime?: string) => {
    const firstTime = startTime || messages.find((m) => m.time)?.time || '15.15';
    const updated = autoSequenceMessageTimes(
      messages,
      firstTime,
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
    onChange({
      ...data,
      statusBarTime: nowTime,
      messages: updated,
    });
  };

  const handleUpdateMessage = (idx: number, patch: Partial<IMessageItem>) => {
    const updated = [...messages];
    if (idx >= 0 && idx < updated.length) {
      updated[idx] = { ...updated[idx], ...patch };
      updateField('messages', updated);
    }
  };

  const handleRemoveMessage = (idx: number) => {
    const updated = [...messages];
    updated.splice(idx, 1);
    updateField('messages', updated);
  };

  const handleMoveMessage = (idx: number, direction: 'up' | 'down') => {
    const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
    if (targetIdx < 0 || targetIdx >= messages.length) return;
    const updated = [...messages];
    const temp = updated[idx];
    updated[idx] = updated[targetIdx];
    updated[targetIdx] = temp;
    updateField('messages', updated);
  };

  return (
    <div className="space-y-4 text-xs font-sans">
      {characters && (
        <CharacterSelector
          characters={characters}
          activeCharacterId={activeCharacterId}
          onSelect={onSelectCharacter}
          onSelectCharacter={onSelectCharacter}
          onSaveCurrent={onSaveProfile || onSaveCharacter}
          onSaveCharacter={onSaveCharacter}
          onDeleteCharacter={onDeleteCharacter}
          onRenameCharacter={onRenameCharacter}
          addLabel={isId ? '+ Folder Baru' : '+ New Folder'}
        />
      )}

      <FormSectionTabs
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
            label: isId ? 'Header & Pengetikan' : 'Header & Composer',
            icon: <User className="w-3.5 h-3.5" />,
          },
          {
            id: 'theme',
            label: isId ? 'Tema & Tata Letak' : 'Theme & Layout',
            icon: <Palette className="w-3.5 h-3.5" />,
          },
        ]}
      />

      {/* TAB 1: MESSAGES */}
      {activeTab === 'messages' && (
        <FormSectionCard
          title={isId ? `Daftar Pesan Percakapan (${messages.length})` : `Conversation Messages (${messages.length})`}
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
              { id: 'text', label: isId ? 'Pesan' : 'Message', bg: '#007AFF', icon: <MessageSquare className="w-4.5 h-4.5" /> },
              { id: 'image', label: isId ? 'Foto' : 'Photo', bg: '#2563eb', icon: <ImageIcon className="w-4.5 h-4.5" /> },
              { id: 'voice_note', label: isId ? 'Suara' : 'Voice', bg: '#0d9488', icon: <Mic className="w-4.5 h-4.5" /> },
              { id: 'view_once', label: isId ? 'Lihat 1x' : 'View 1x', bg: '#7c3aed', icon: <QuickAddViewOnceIcon /> },
              { id: 'document', label: isId ? 'File' : 'Document', bg: '#4f46e5', icon: <FileText className="w-4.5 h-4.5" /> },
              { id: 'location', label: isId ? 'Lokasi' : 'Location', bg: '#10b981', icon: <MapPin className="w-4.5 h-4.5" /> },
              { id: 'call', label: isId ? 'Panggilan' : 'Call', bg: '#059669', icon: <QuickAddCallIcon /> },
              { id: 'video_call', label: 'Video Call', bg: '#64748b', icon: <QuickAddVideoCallIcon bg="#64748b" /> },
              { id: 'missed_call', label: isId ? 'Tak Terjawab' : 'Missed', bg: '#e11d48', icon: <QuickAddMissedCallIcon /> },
              { id: 'missed_video_call', label: isId ? 'Vid Tak Terjawab' : 'Missed Vid', bg: '#dc2626', icon: <QuickAddMissedVideoIcon bg="#dc2626" /> },
              { id: 'sticker', label: isId ? 'Stiker' : 'Sticker', bg: '#ec4899', icon: <Smile className="w-4.5 h-4.5" /> },
              { id: 'typing', label: isId ? 'Mengetik' : 'Typing', bg: '#475569', icon: <Keyboard className="w-4.5 h-4.5" />, requiresSide: false },
              { id: 'deleted', label: isId ? 'Ditarik' : 'Unsent', bg: '#6b7280', icon: <Ban className="w-4.5 h-4.5" /> },
              { id: 'date', label: isId ? 'Tanggal' : 'Date', bg: '#059669', icon: <Calendar className="w-4.5 h-4.5" />, requiresSide: false },
            ]}
            onAdd={(id, side) => {
              const targetSender: 'me' | 'them' =
                id === 'date' || id === 'typing'
                  ? 'them'
                  : side === 'incoming'
                    ? 'them'
                    : 'me';
              handleAddMessage(targetSender, id as IMessageItem['type']);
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
                  { id: 'step_1', label: '+1m' },
                  { id: 'same', label: isId ? 'Sama' : 'Same' },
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
                <span>{isId ? 'Urutkan Jam' : 'Sequence'}</span>
              </button>
              <button
                type="button"
                onClick={handleSyncToCurrentClock}
                className="px-2.5 py-1 text-[10px] font-bold bg-white dark:bg-slate-800 hover:bg-purple-50 dark:hover:bg-slate-700 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 rounded-lg cursor-pointer transition-colors flex items-center gap-1"
              >
                <Clock className="w-3 h-3" />
                <span>{isId ? 'Sekarang' : 'Now'}</span>
              </button>
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    const next = messages.map((msg) => {
                      if (msg.type === 'date' || msg.type === 'system' || (msg.sender as string) === 'system') {
                        return msg;
                      }
                      return {
                        ...msg,
                        sender: (msg.sender === 'me' ? 'them' : 'me') as 'me' | 'them',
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
            {messages.map((msg, idx) => {
              const key = msg.id || String(idx);
              const isCollapsed = Boolean(collapsedMsgIds[key]);
              return (
                <IMessageMessageCard
                  key={key}
                  msg={msg}
                  idx={idx}
                  total={messages.length}
                  data={data}
                  isId={isId}
                  isCollapsed={isCollapsed}
                  onToggleCollapse={() => setCollapsedMsgIds((p) => ({ ...p, [key]: !isCollapsed }))}
                  isSenderNameOpen={Boolean(openSenderNameIds[key])}
                  onToggleSenderNameOpen={(checked) =>
                    setOpenSenderNameIds((prev) => ({ ...prev, [key]: checked }))
                  }
                  groupMemberChips={groupMemberChips}
                  onUpdateMessage={handleUpdateMessage}
                  onMoveMessage={handleMoveMessage}
                  onRemoveMessage={handleRemoveMessage}
                />
              );
            })}
          </div>
        </FormSectionCard>
      )}

      {/* TAB 2: HEADER & COMPOSER */}
      {activeTab === 'header' && (
        <IMessageHeaderTab
          data={data}
          isId={isId}
          onChange={onChange}
          updateField={updateField}
          stagedComposerImages={stagedComposerImages}
          multiPhotoInputRef={multiPhotoInputRef}
          onBatchComposerUpload={handleBatchComposerUpload}
          onAdjustStagedPhoto={handleAdjustStagedPhoto}
          onRemoveStagedPhoto={handleRemoveStagedPhoto}
          onClearAllStagedPhotos={handleClearAllStagedPhotos}
        />
      )}

      {/* TAB 3: THEME & LAYOUT */}
      {activeTab === 'theme' && (
        <IMessageThemeTab
          data={data}
          isId={isId}
          onChange={onChange}
          updateField={updateField}
          isThemeCustomizationOpen={isThemeCustomizationOpen}
          showFineTuneColors={showFineTuneColors}
          setShowFineTuneColors={setShowFineTuneColors}
          onToggleThemeCustomization={handleToggleThemeCustomization}
          onSwitchThemeMode={handleSwitchThemeMode}
          onApplyPreset={handleApplyPreset}
          onResetCustomColors={handleResetCustomColors}
        />
      )}

      {onSaveProfile && <SaveProfileButton onSave={onSaveProfile} />}

      {cropQueue.length > 0 &&
        typeof document !== 'undefined' &&
        createPortal(
          <ImageCropperModal
            isOpen={cropQueue.length > 0}
            imageSrc={cropQueue[0]?.src || ''}
            sessionId={cropQueue[0]?.id}
            onClose={handleCancelComposerCrop}
            onCropComplete={handleApplyComposerCrop}
            cropShape="rect"
            allow916={true}
          />,
          document.body
        )}
    </div>
  );
};

