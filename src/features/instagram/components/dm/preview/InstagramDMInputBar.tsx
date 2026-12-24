import React, { useRef, useState } from 'react';
import { InstagramDMData, InstagramDMMessage } from '../../../../../types';
import { IOSEmojiText } from '../../../../../utils/iosEmoji';
import { normalizeColor } from '../../../../../utils/colorUtils';
import { INSTAGRAM_DM_PRESETS } from '../../../../../data/instagramPresets';
import { useLanguage } from '../../../../../context/LanguageContext';
import { LiveChatSendChooser } from '../../../../../components/LiveChatSendChooser';
import { ChatVoiceNoteDrawer } from '../../../../../components/ChatVoiceNoteDrawer';
import { stopCanvasDrag } from '../../../../../components/InlinePreviewControls';
import { formatChatTime } from '../../../../../utils/chatTimeUtils';
import { ensureSolidColor } from '../helpers/instagramDmHelpers';
import {
  CameraSolidIcon,
  GalleryOutlineIcon,
  MicOutlineIcon,
  PlusCircleOutlineIcon,
  SearchSolidIcon,
  SendPlaneSolidIcon,
  StickerOutlineIcon,
} from './InstagramDMIcons';

export const InstagramDMInputBar: React.FC<{
  data: InstagramDMData;
  isDark: boolean;
  groupMemberNames: string[];
  onOpenAddSheet: () => void;
  onChange?: (data: InstagramDMData) => void;
}> = ({ data, isDark, groupMemberNames, onOpenAddSheet, onChange }) => {
  const { language } = useLanguage();
  const [isInputFocused, setIsInputFocused] = useState(false);
  const [isSendChooserOpen, setIsSendChooserOpen] = useState(false);
  const [isVoiceDrawerOpen, setIsVoiceDrawerOpen] = useState(false);
  const [localSendSide, setLocalSendSide] = useState<'incoming' | 'outgoing'>('outgoing');
  const [localSendMember, setLocalSendMember] = useState<string | null>(null);
  const [localSendTime, setLocalSendTime] = useState<string>('');

  const inputRef = useRef<HTMLInputElement | null>(null);
  const composerBarRef = useRef<HTMLDivElement | null>(null);

  const activeSendSide: 'incoming' | 'outgoing' = onChange
    ? (data.draftSide || localSendSide)
    : localSendSide;
  const activeSendMember: string | null = onChange
    ? (data.draftSenderName?.trim() || localSendMember)
    : localSendMember;
  const draftSendTime: string = onChange
    ? (data.draftTime ?? localSendTime)
    : localSendTime;

  const setDraftSendTime = (val: string) => {
    setLocalSendTime(val);
    if (onChange) onChange({ ...data, draftTime: val });
  };

  const rawBottomText = data.bottomInputText ?? '';
  const isDefaultPlaceholder = rawBottomText === 'Message...' || rawBottomText === 'Kirim pesan...';
  const draftValue = isDefaultPlaceholder ? '' : rawBottomText;
  const hasDraftText = draftValue.trim().length > 0;
  const placeholderText = language === 'id' ? 'Kirim pesan...' : 'Message...';

  const sideOrMemberPatch = (
    side: 'incoming' | 'outgoing',
    isGroup: boolean,
    member?: string
  ): Partial<InstagramDMData> =>
    side === 'incoming' && isGroup && member ? { draftSenderName: member } : {};

  const handleSendWithSide = (side: 'incoming' | 'outgoing', memberOverride?: string) => {
    const cleanText = draftValue.trim();
    if (!cleanText || !onChange) return;
    const formattedTime = draftSendTime.trim() ? formatChatTime(draftSendTime, '12.00') : '';
    const chosenMember = (memberOverride ?? activeSendMember ?? (data.isGroupChat ? groupMemberNames[0] : ''))?.trim();
    const matchedPrev =
      side === 'incoming' && data.isGroupChat && chosenMember
        ? [...(data.messages || [])].reverse().find(
            (m) =>
              m.sender === 'incoming' &&
              (m.senderName || '').trim().toLowerCase() === chosenMember.toLowerCase()
          )
        : undefined;

    const newMsg: InstagramDMMessage = {
      id: 'ig-msg-' + Date.now(),
      sender: side,
      text: cleanText,
      time: formattedTime,
      showSeen: side === 'outgoing' ? false : undefined,
      ...(side === 'incoming' && data.isGroupChat && chosenMember
        ? {
            senderName: chosenMember,
            ...(matchedPrev?.senderAvatar ? { senderAvatar: matchedPrev.senderAvatar } : {}),
            ...(matchedPrev?.senderColor ? { senderColor: matchedPrev.senderColor } : {}),
          }
        : {}),
    };

    setLocalSendSide(side);
    setIsSendChooserOpen(false);
    setIsInputFocused(false);
    onChange({
      ...data,
      messages: [...(data.messages || []), newMsg],
      bottomInputText: '',
      draftSide: side,
      ...(formattedTime ? { draftTime: formattedTime } : {}),
      ...(side === 'incoming' && data.isGroupChat && chosenMember ? { draftSenderName: chosenMember } : {}),
    });
  };

  const handleSendVoiceNote = (payload: {
    side: 'incoming' | 'outgoing';
    duration: string;
    time?: string;
    senderName?: string;
  }) => {
    if (!onChange) return;
    const formattedTime = payload.time?.trim() ? formatChatTime(payload.time, '12.00') : '';
    const chosenMember = (payload.senderName ?? activeSendMember ?? (data.isGroupChat ? groupMemberNames[0] : ''))?.trim();
    const matchedPrev =
      payload.side === 'incoming' && data.isGroupChat && chosenMember
        ? [...(data.messages || [])].reverse().find(
            (m) =>
              m.sender === 'incoming' &&
              (m.senderName || '').trim().toLowerCase() === chosenMember.toLowerCase()
          )
        : undefined;

    const newMsg: InstagramDMMessage = {
      id: 'ig-msg-' + Date.now(),
      sender: payload.side,
      type: 'voice_note',
      voiceDuration: payload.duration || '0:12',
      time: formattedTime,
      showSeen: payload.side === 'outgoing' ? false : undefined,
      ...(payload.side === 'incoming' && data.isGroupChat && chosenMember
        ? {
            senderName: chosenMember,
            ...(matchedPrev?.senderAvatar ? { senderAvatar: matchedPrev.senderAvatar } : {}),
            ...(matchedPrev?.senderColor ? { senderColor: matchedPrev.senderColor } : {}),
          }
        : {}),
    };

    setLocalSendSide(payload.side);
    setIsVoiceDrawerOpen(false);
    onChange({
      ...data,
      messages: [...(data.messages || []), newMsg],
      draftSide: payload.side,
      ...sideOrMemberPatch(payload.side, Boolean(data.isGroupChat), chosenMember),
    });
  };

  const isCustomActive = Boolean(data.useCustomTheme);
  const activePreset =
    isCustomActive && data.activeThemePreset
      ? INSTAGRAM_DM_PRESETS.find((p) => p.id === data.activeThemePreset)
      : undefined;

  let barBgColor: string;
  let cameraBgColor: string;
  let cameraIconColor: string;
  let customIconColor: string;
  let placeholderColor: string;

  if (isCustomActive) {
    if (data.customPillBg) {
      const solidCustomPill = ensureSolidColor(data.customPillBg);
      barBgColor = solidCustomPill || (isDark ? '#262626' : '#efefef');
    } else if (activePreset && (activePreset.pillBg || activePreset.headerBg)) {
      barBgColor =
        activePreset.pillBg ||
        activePreset.headerBg ||
        (activePreset.themeMode === 'dark' ? '#262626' : '#efefef');
    } else if (data.customHeaderBg) {
      const solidHeader = ensureSolidColor(data.customHeaderBg);
      barBgColor = solidHeader || (isDark ? '#262626' : '#efefef');
    } else {
      barBgColor = isDark ? '#262626' : '#efefef';
    }

    const rawCameraColor =
      data.customCameraBg || activePreset?.cameraBg || activePreset?.iconColor || '#0095f6';
    cameraBgColor = normalizeColor(rawCameraColor) || '#0095f6';

    const rawCameraIconColor =
      data.customCameraIconColor || activePreset?.cameraIconColor || '#ffffff';
    cameraIconColor = normalizeColor(rawCameraIconColor) || '#ffffff';

    customIconColor = data.customIconColor
      ? normalizeColor(data.customIconColor) || '#ffffff'
      : activePreset?.iconColor
      ? normalizeColor(activePreset.iconColor) || '#ffffff'
      : isDark
      ? '#ffffff'
      : '#262626';

    const rawPlaceholderColor = data.customSecondaryTextColor
      ? data.customSecondaryTextColor
      : activePreset?.secondaryTextColor
      ? activePreset.secondaryTextColor
      : isDark
      ? '#a1a1aa'
      : '#6b7280';
    placeholderColor = normalizeColor(rawPlaceholderColor) || (isDark ? '#a1a1aa' : '#6b7280');
  } else {
    barBgColor = isDark ? '#262626' : '#efefef';
    cameraBgColor = '#a855f7';
    cameraIconColor = '#ffffff';
    customIconColor = isDark ? '#ffffff' : '#262626';
    placeholderColor = isDark ? '#a1a1aa' : '#6b7280';
  }

  const activeTextColor =
    isCustomActive && data.customTextColor
      ? normalizeColor(data.customTextColor)
      : activePreset?.textColor
      ? normalizeColor(activePreset.textColor)
      : isDark
      ? '#ffffff'
      : '#111827';

  return (
    <div className="shrink-0 pt-0.5 pb-1 px-1.5 select-none w-full relative z-20 bg-transparent">
      <ChatVoiceNoteDrawer
        isOpen={isVoiceDrawerOpen}
        onClose={() => setIsVoiceDrawerOpen(false)}
        onSendVoiceNote={handleSendVoiceNote}
        activeSide={activeSendSide}
        onSelectSide={(side) => {
          setLocalSendSide(side);
          if (side === 'outgoing') setLocalSendMember(null);
          if (onChange) {
            onChange({
              ...data,
              draftSide: side,
              ...(side === 'outgoing' ? { draftSenderName: '' } : {}),
            });
          }
        }}
        sendTime={draftSendTime || '12.00'}
        onChangeSendTime={setDraftSendTime}
        showTimePicker={true}
        isGroupChat={Boolean(data.isGroupChat)}
        groupMembers={groupMemberNames}
        activeSenderName={activeSendMember}
        onSelectGroupMember={(member) => {
          setLocalSendMember(member);
          setLocalSendSide('incoming');
          if (onChange) {
            onChange({
              ...data,
              draftSide: 'incoming',
              draftSenderName: member,
            });
          }
        }}
        theme={isDark ? 'dark' : 'light'}
        accentColor={cameraBgColor}
        className="mb-1.5"
      />

      <div
        ref={composerBarRef}
        onClick={(e) => {
          if (!onChange) return;
          e.stopPropagation();
          setIsInputFocused(true);
          setIsVoiceDrawerOpen(false);
          setIsSendChooserOpen(true);
          inputRef.current?.focus();
        }}
        onDoubleClick={(e) => {
          if (!onChange) return;
          e.stopPropagation();
          setIsVoiceDrawerOpen(false);
          setIsSendChooserOpen(true);
        }}
        style={{ backgroundColor: barBgColor }}
        className={`no-drag relative flex items-center justify-between w-full min-h-[38px] px-1.5 py-0.5 rounded-full transition-all duration-150 shadow-xs border ${
          isDark ? 'border-white/[0.08]' : 'border-black/[0.04]'
        }`}
      >
        <LiveChatSendChooser
          mode="you-me-time"
          isOpen={isSendChooserOpen}
          onClose={() => setIsSendChooserOpen(false)}
          onSendLeft={() => handleSendWithSide('incoming')}
          onSendRight={() => handleSendWithSide('outgoing')}
          activeSide={activeSendSide}
          onSelectSide={(side) => {
            setLocalSendSide(side);
            if (side === 'outgoing') setLocalSendMember(null);
            if (onChange) {
              onChange({
                ...data,
                draftSide: side,
                ...(side === 'outgoing' ? { draftSenderName: '' } : {}),
              });
            }
          }}
          sendTime={draftSendTime || '12.00'}
          onChangeSendTime={setDraftSendTime}
          onConfirm={() => {
            if (draftSendTime.trim()) {
              setDraftSendTime(formatChatTime(draftSendTime, '12.00'));
            }
            setIsSendChooserOpen(false);
            inputRef.current?.focus();
          }}
          theme={isDark ? 'dark' : 'light'}
          accentColor={cameraBgColor}
          composerRef={composerBarRef}
          isGroupChat={Boolean(data.isGroupChat)}
          groupMembers={groupMemberNames}
          activeSenderName={activeSendMember}
          onSelectGroupMember={(member) => {
            setLocalSendMember(member);
            setLocalSendSide('incoming');
            if (onChange) {
              onChange({
                ...data,
                draftSide: 'incoming',
                draftSenderName: member,
              });
            }
          }}
        />

        <div className="flex items-center space-x-2 min-w-0 flex-1 pr-1">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (onChange && !hasDraftText) onOpenAddSheet();
            }}
            style={{ backgroundColor: cameraBgColor }}
            className="w-7.5 h-7.5 rounded-full flex items-center justify-center text-white shrink-0 cursor-pointer shadow-xs transition-colors hover:opacity-90 self-center"
            title={hasDraftText ? 'Search' : 'Camera'}
          >
            {hasDraftText ? (
              <SearchSolidIcon color={cameraIconColor} />
            ) : (
              <CameraSolidIcon color={cameraIconColor} />
            )}
          </button>

          <div className="relative flex-1 min-w-0 flex items-center">
            {(!isInputFocused || !onChange) && (
              <span
                className="text-[13.5px] font-normal select-none tracking-tight whitespace-nowrap truncate max-w-full leading-none py-0.5 flex-1"
                style={{ color: hasDraftText ? activeTextColor : placeholderColor }}
              >
                <IOSEmojiText text={draftValue || placeholderText} />
              </span>
            )}
            {onChange && (
              <input
                ref={inputRef}
                type="text"
                value={draftValue}
                onChange={(event) => onChange({ ...data, bottomInputText: event.target.value })}
                onFocus={() => {
                  setIsInputFocused(true);
                  setIsVoiceDrawerOpen(false);
                  setIsSendChooserOpen(true);
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  setIsInputFocused(true);
                  setIsVoiceDrawerOpen(false);
                  setIsSendChooserOpen(true);
                }}
                onBlur={() => setIsInputFocused(false)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' && hasDraftText) {
                    event.preventDefault();
                    handleSendWithSide(activeSendSide);
                  } else if (event.key === 'Escape') {
                    setIsSendChooserOpen(false);
                    event.currentTarget.blur();
                  }
                }}
                placeholder={placeholderText}
                style={{ color: hasDraftText ? activeTextColor : placeholderColor }}
                className={
                  isInputFocused
                    ? 'w-full bg-transparent border-none outline-none text-[13.5px] font-normal tracking-tight leading-none py-0.5 m-0 p-0 focus:ring-0 placeholder:opacity-60 no-drag'
                    : 'absolute inset-0 w-full h-full opacity-0 cursor-text z-10 no-drag'
                }
              />
            )}
          </div>
        </div>

        {hasDraftText ? (
          <button
            type="button"
            onPointerDown={onChange ? stopCanvasDrag : undefined}
            onMouseDown={(e) => {
              e.preventDefault();
              stopCanvasDrag(e);
            }}
            onClick={(e) => {
              e.stopPropagation();
              handleSendWithSide(activeSendSide);
            }}
            onDoubleClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setIsSendChooserOpen(true);
            }}
            style={{ backgroundColor: cameraBgColor }}
            className="no-drag h-7.5 px-3 min-w-[42px] rounded-full flex items-center justify-center text-white shrink-0 cursor-pointer shadow-xs transition-all hover:opacity-90 active:scale-95"
            title={
              language === 'id'
                ? `Kirim (${activeSendSide === 'outgoing' ? 'Aku' : activeSendMember || 'Kamu'})`
                : `Send (${activeSendSide === 'outgoing' ? 'Me' : activeSendMember || 'You'})`
            }
          >
            <SendPlaneSolidIcon color={cameraIconColor} bgColor={cameraBgColor} />
          </button>
        ) : (
          <div className="flex items-center space-x-1 shrink-0 pr-0.5" style={{ color: customIconColor }}>
            <button
              type="button"
              onPointerDown={onChange ? stopCanvasDrag : undefined}
              onMouseDown={onChange ? stopCanvasDrag : undefined}
              onClick={(e) => {
                if (!onChange) return;
                e.stopPropagation();
                setIsSendChooserOpen(false);
                setIsVoiceDrawerOpen((prev) => !prev);
              }}
              className="no-drag p-0.5 transition-opacity opacity-100 cursor-pointer shrink-0 hover:opacity-80"
              title="Voice Note"
            >
              <MicOutlineIcon />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                if (onChange) onOpenAddSheet();
              }}
              className="p-0.5 transition-opacity opacity-100 cursor-pointer shrink-0 hover:opacity-80"
              title="Gallery"
            >
              <GalleryOutlineIcon />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                if (onChange) onOpenAddSheet();
              }}
              className="p-0.5 transition-opacity opacity-100 cursor-pointer shrink-0 hover:opacity-80"
              title="Stickers"
            >
              <StickerOutlineIcon />
            </button>
            <button
              type="button"
              onPointerDown={onChange ? stopCanvasDrag : undefined}
              onMouseDown={onChange ? stopCanvasDrag : undefined}
              onClick={(e) => {
                e.stopPropagation();
                if (onChange) {
                  setIsSendChooserOpen(false);
                  setIsVoiceDrawerOpen(false);
                  onOpenAddSheet();
                }
              }}
              className="no-drag p-0.5 transition-opacity opacity-100 cursor-pointer shrink-0 hover:opacity-80"
              title="More"
            >
              <PlusCircleOutlineIcon />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
