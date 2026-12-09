import React, { useRef, useState } from 'react';
import { WhatsAppChatData } from '../../../../../types';
import { LiveChatSendChooser } from '../../../../../components/LiveChatSendChooser';
import { ChatVoiceNoteDrawer } from '../../../../../components/ChatVoiceNoteDrawer';
import { formatChatTime } from '../../../../../utils/chatTimeUtils';
import { stopCanvasDrag } from '../../../../../components/InlinePreviewControls';

interface Props {
  data: WhatsAppChatData;
  activeBarBg?: string;
  activeMainText?: string;
  activeIconColor?: string;
  inputBarIconColor: string;
  useCustomColors: boolean;
  isAndroid: boolean;
  isDark: boolean;
  isEffectiveDark?: boolean;
  language: string;
  groupMemberNames?: string[];
  onOpenAddSheet?: () => void;
  onChange?: (updated: WhatsAppChatData) => void;
}

export const WhatsAppChatInputBar: React.FC<Props> = ({
  data,
  activeBarBg,
  activeMainText,
  activeIconColor,
  inputBarIconColor,
  useCustomColors,
  isAndroid,
  isDark,
  isEffectiveDark = isDark,
  language,
  groupMemberNames = [],
  onOpenAddSheet,
  onChange,
}) => {
  const { isGroupChat = false } = data;
  const [isSendChooserOpen, setIsSendChooserOpen] = useState(false);
  const [isVoiceDrawerOpen, setIsVoiceDrawerOpen] = useState(false);
  const [localSendSide, setLocalSendSide] = useState<'incoming' | 'outgoing'>('outgoing');
  const [localSendMember, setLocalSendMember] = useState<string | null>(null);
  const [localSendTime, setLocalSendTime] = useState<string>('12.00');

  const composerBarRef = useRef<HTMLDivElement | null>(null);
  const composerTextareaRef = useRef<HTMLTextAreaElement | null>(null);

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

  const getSendBtnContrastText = (fallback: string) => {
    const raw = (activeIconColor || fallback).trim();
    const hm = raw.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
    if (hm) {
      const h = hm[1].length === 3 ? hm[1].split('').map((c) => c + c).join('') : hm[1];
      const n = parseInt(h, 16);
      return (0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255 > 0.6
        ? '#0b141a'
        : '#ffffff';
    }
    return '#ffffff';
  };

  const handleSendDraftWithSide = (side: 'incoming' | 'outgoing', memberOverride?: string) => {
    if (!onChange || !(data.inputText || '').trim()) return;
    const formattedTime = formatChatTime(draftSendTime, '12.00');
    const chosenMember = (memberOverride ?? activeSendMember ?? (isGroupChat ? groupMemberNames[0] : ''))?.trim();
    const matchedPrev =
      side === 'incoming' && isGroupChat && chosenMember
        ? [...(data.messages || [])].reverse().find(
            (m) =>
              m.sender === 'incoming' &&
              (m.senderName || '').trim().toLowerCase() === chosenMember.toLowerCase()
          )
        : undefined;

    const newMsg = {
      id: 'wa-msg-' + Date.now(),
      sender: side,
      type: 'text' as const,
      text: data.inputText!.trim(),
      time: formattedTime,
      isRead: true,
      ...(side === 'incoming' && isGroupChat && chosenMember
        ? {
            senderName: chosenMember,
            ...(matchedPrev?.senderColor ? { senderColor: matchedPrev.senderColor } : {}),
            ...(matchedPrev?.senderAvatar ? { senderAvatar: matchedPrev.senderAvatar } : {}),
          }
        : {}),
    };

    setLocalSendSide(side);
    setLocalSendTime(formattedTime);
    setIsSendChooserOpen(false);
    onChange({
      ...data,
      messages: [...(data.messages || []), newMsg],
      inputText: '',
      draftSide: side,
      draftTime: formattedTime,
      ...(side === 'incoming' && isGroupChat && chosenMember ? { draftSenderName: chosenMember } : {}),
    });
  };

  const handleSendVoiceNote = (payload: {
    side: 'incoming' | 'outgoing';
    duration: string;
    time?: string;
    senderName?: string;
  }) => {
    if (!onChange) return;
    const formattedTime = formatChatTime(payload.time || draftSendTime, '12.00');
    const chosenMember = (payload.senderName ?? activeSendMember ?? (isGroupChat ? groupMemberNames[0] : ''))?.trim();
    const matchedPrev =
      payload.side === 'incoming' && isGroupChat && chosenMember
        ? [...(data.messages || [])].reverse().find(
            (m) =>
              m.sender === 'incoming' &&
              (m.senderName || '').trim().toLowerCase() === chosenMember.toLowerCase()
          )
        : undefined;

    const newMsg = {
      id: 'wa-msg-' + Date.now(),
      sender: payload.side,
      type: 'voice_note' as const,
      voiceDuration: payload.duration || '0:12',
      time: formattedTime,
      isRead: true,
      ...(payload.side === 'incoming' && isGroupChat && chosenMember
        ? {
            senderName: chosenMember,
            ...(matchedPrev?.senderColor ? { senderColor: matchedPrev.senderColor } : {}),
            ...(matchedPrev?.senderAvatar ? { senderAvatar: matchedPrev.senderAvatar } : {}),
          }
        : {}),
    };

    setLocalSendSide(payload.side);
    setLocalSendTime(formattedTime);
    setIsVoiceDrawerOpen(false);
    onChange({
      ...data,
      messages: [...(data.messages || []), newMsg],
      draftSide: payload.side,
      draftTime: formattedTime,
      ...(payload.side === 'incoming' && isGroupChat && chosenMember ? { draftSenderName: chosenMember } : {}),
    });
  };

  const hasDraft = Boolean((data.inputText || '').trim());

  return (
    <div className="shrink-0 z-20">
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
        sendTime={draftSendTime}
        onChangeSendTime={setDraftSendTime}
        showTimePicker={true}
        isGroupChat={isGroupChat}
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
        theme={isEffectiveDark ? 'dark' : 'light'}
        accentColor={activeIconColor || (isAndroid ? '#00a884' : '#007AFF')}
        className="mx-2 mb-1.5"
      />

      <div
        ref={composerBarRef}
        onDoubleClick={(e) => {
          if (!onChange) return;
          e.stopPropagation();
          setIsVoiceDrawerOpen(false);
          setIsSendChooserOpen(true);
        }}
        style={{
          backgroundColor: activeBarBg || (isAndroid ? 'transparent' : undefined),
          borderColor: (useCustomColors || isAndroid) ? 'transparent' : undefined,
        }}
        className={`no-drag relative px-2 py-1.5 flex items-center space-x-1.5 min-h-[46px] transition-colors ${
          !useCustomColors &&
          !isAndroid &&
          (isDark
            ? 'bg-[#1c1c1e] border-t border-white/10 text-white'
            : 'bg-[#F6F6F6] border-t border-black/8 text-slate-800')
        }`}
      >
        <LiveChatSendChooser
          mode="you-me-time"
          isOpen={isSendChooserOpen}
          onClose={() => setIsSendChooserOpen(false)}
          onSendLeft={() => handleSendDraftWithSide('incoming')}
          onSendRight={() => handleSendDraftWithSide('outgoing')}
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
          sendTime={draftSendTime}
          onChangeSendTime={setDraftSendTime}
          onConfirm={() => {
            const clean = formatChatTime(draftSendTime, '12.00');
            setDraftSendTime(clean);
            setIsSendChooserOpen(false);
            composerTextareaRef.current?.focus();
          }}
          theme={isEffectiveDark ? 'dark' : 'light'}
          accentColor={activeIconColor || (isAndroid ? '#00a884' : '#007AFF')}
          composerRef={composerBarRef}
          isGroupChat={isGroupChat}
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

        {isAndroid ? (
          <div className="flex items-center space-x-1.5 w-full">
            <div
              onClick={(e) => {
                e.stopPropagation();
                if (onChange) {
                  setIsVoiceDrawerOpen(false);
                  setIsSendChooserOpen(true);
                  composerTextareaRef.current?.focus();
                }
              }}
              style={{
                backgroundColor: isDark ? '#1f2c34' : '#ffffff',
                color: activeMainText || (isDark ? '#ffffff' : '#111b21'),
              }}
              className="no-drag flex-1 rounded-full px-3.5 py-1.5 flex items-center shadow-2xs border-0 min-h-[42px] transition-colors cursor-text"
            >
              <button
                type="button"
                style={{ color: isDark ? '#8696a0' : '#54656f' }}
                className="hover:opacity-80 p-0.5 mr-2 shrink-0 cursor-pointer flex items-center justify-center"
                title="Emoji"
              >
                <svg className="w-5.5 h-5.5 fill-none stroke-current" strokeWidth="1.8" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M8 14s1.5 2 4 2 4-2 4-2" strokeLinecap="round" />
                  <line x1="9" y1="9" x2="9.01" y2="9" strokeWidth="2.5" strokeLinecap="round" />
                  <line x1="15" y1="9" x2="15.01" y2="9" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </button>

              <div className="grid grid-cols-1 flex-1 relative min-w-0 items-center">
                <span className="col-start-1 row-start-1 invisible whitespace-pre-wrap break-words break-all text-[14px] leading-snug px-0 py-0 min-h-[18px] max-h-[90px] overflow-hidden">
                  {(data.inputText || '') + ' '}
                </span>
                <textarea
                  ref={composerTextareaRef}
                  rows={1}
                  value={data.inputText ?? ''}
                  onChange={(e) => onChange?.({ ...data, inputText: e.target.value })}
                  onFocus={() => {
                    if (onChange) {
                      setIsVoiceDrawerOpen(false);
                      setIsSendChooserOpen(true);
                    }
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (onChange) {
                      setIsVoiceDrawerOpen(false);
                      setIsSendChooserOpen(true);
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey && hasDraft) {
                      e.preventDefault();
                      handleSendDraftWithSide(activeSendSide);
                    } else if (e.key === 'Escape') {
                      setIsSendChooserOpen(false);
                    }
                  }}
                  placeholder={language === 'id' ? 'Ketik pesan' : 'Message'}
                  style={{ color: activeMainText || (isDark ? '#ffffff' : '#111b21') }}
                  className="col-start-1 row-start-1 w-full bg-transparent border-none outline-none focus:outline-none text-[14px] leading-snug p-0 resize-none break-words break-all whitespace-pre-wrap overflow-y-auto max-h-[90px]"
                />
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenAddSheet?.();
                }}
                style={{ color: isDark ? '#8696a0' : '#54656f' }}
                className="hover:opacity-80 p-1 ml-1.5 shrink-0 cursor-pointer flex items-center justify-center rotate-[45deg]"
                title={language === 'id' ? 'Tambah lampiran' : 'Add attachment'}
              >
                <svg className="w-5 h-5 fill-none stroke-current" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
                </svg>
              </button>
            </div>

            <button
              type="button"
              onPointerDown={onChange ? stopCanvasDrag : undefined}
              onMouseDown={(e) => {
                e.preventDefault();
                stopCanvasDrag(e);
              }}
              onClick={(e) => {
                e.stopPropagation();
                if (!onChange) return;
                if (hasDraft) {
                  handleSendDraftWithSide(activeSendSide);
                } else {
                  setIsSendChooserOpen(false);
                  setIsVoiceDrawerOpen((prev) => !prev);
                }
              }}
              style={{
                backgroundColor: activeIconColor || '#00a884',
                color: getSendBtnContrastText('#00a884'),
              }}
              className="no-drag w-10.5 h-10.5 rounded-full flex items-center justify-center transition-all shrink-0 cursor-pointer shadow-md hover:brightness-105 active:scale-95"
              title={hasDraft ? (language === 'id' ? 'Kirim pesan' : 'Send message') : (language === 'id' ? 'Pesan suara' : 'Voice message')}
            >
              {hasDraft ? (
                <svg className="w-5 h-5 fill-current ml-0.5" viewBox="0 0 24 24">
                  <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                </svg>
              ) : (
                <svg className="w-5 h-5 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                  <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                  <line x1="12" y1="19" x2="12" y2="23" />
                </svg>
              )}
            </button>
          </div>
        ) : (
          /* iOS WhatsApp Input Bar — Rounded Pill Message Box */
          <>
            <button
              type="button"
              onPointerDown={onChange ? stopCanvasDrag : undefined}
              onMouseDown={onChange ? stopCanvasDrag : undefined}
              onClick={(e) => {
                e.stopPropagation();
                if (onChange) {
                  setIsSendChooserOpen(false);
                  setIsVoiceDrawerOpen(false);
                  onOpenAddSheet?.();
                }
              }}
              style={{ color: inputBarIconColor }}
              className="no-drag hover:opacity-80 p-0.5 transition-opacity shrink-0 cursor-pointer flex items-center justify-center"
              title={language === 'id' ? 'Tambah lampiran' : 'Add attachment'}
            >
              <svg className="w-6.5 h-6.5 fill-none stroke-current" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <line x1="12" y1="4" x2="12" y2="20" />
                <line x1="4" y1="12" x2="20" y2="12" />
              </svg>
            </button>

            <div
              onClick={(e) => {
                e.stopPropagation();
                if (onChange) {
                  setIsVoiceDrawerOpen(false);
                  setIsSendChooserOpen(true);
                  composerTextareaRef.current?.focus();
                }
              }}
              style={{
                backgroundColor: useCustomColors
                  ? (typeof activeMainText === 'string' &&
                    (activeMainText.toLowerCase().startsWith('#f') ||
                      activeMainText.toLowerCase() === '#ffffff')
                      ? 'rgba(255, 255, 255, 0.18)'
                      : 'rgba(0, 0, 0, 0.07)')
                  : undefined,
                color: activeMainText,
                borderColor: useCustomColors
                  ? (typeof activeMainText === 'string' &&
                    (activeMainText.toLowerCase().startsWith('#f') ||
                      activeMainText.toLowerCase() === '#ffffff')
                      ? 'rgba(255, 255, 255, 0.25)'
                      : 'rgba(0, 0, 0, 0.12)')
                  : undefined,
              }}
              className={`no-drag relative flex-1 min-w-0 rounded-full px-3.5 py-[6px] min-h-[34px] flex items-center text-[13.5px] border backdrop-blur-2xs transition-colors cursor-text ${
                !useCustomColors &&
                (isDark
                  ? 'bg-black border-gray-700 text-slate-100'
                  : 'bg-white border-gray-300 text-slate-900')
              }`}
            >
              <div className="grid grid-cols-1 flex-1 relative min-w-0 items-center">
                <span
                  className={`col-start-1 row-start-1 invisible whitespace-pre-wrap break-words break-all text-[13.5px] leading-snug px-0 py-0 min-h-[18px] max-h-[90px] overflow-hidden ${
                    !hasDraft ? 'pr-6' : ''
                  }`}
                >
                  {(data.inputText || '') + ' '}
                </span>
                <textarea
                  ref={composerTextareaRef}
                  rows={1}
                  value={data.inputText ?? ''}
                  onChange={(e) => onChange?.({ ...data, inputText: e.target.value })}
                  onFocus={() => {
                    if (onChange) {
                      setIsVoiceDrawerOpen(false);
                      setIsSendChooserOpen(true);
                    }
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (onChange) {
                      setIsVoiceDrawerOpen(false);
                      setIsSendChooserOpen(true);
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey && hasDraft) {
                      e.preventDefault();
                      handleSendDraftWithSide(activeSendSide);
                    } else if (e.key === 'Escape') {
                      setIsSendChooserOpen(false);
                    }
                  }}
                  placeholder=""
                  style={{ color: activeMainText }}
                  className={`col-start-1 row-start-1 w-full bg-transparent border-none outline-none focus:outline-none text-[13.5px] leading-snug p-0 resize-none break-words break-all whitespace-pre-wrap overflow-y-auto max-h-[90px] ${
                    !hasDraft ? 'pr-7' : ''
                  } ${
                    !useCustomColors && (isDark ? 'text-slate-100' : 'text-slate-900')
                  }`}
                />
              </div>

              {!hasDraft && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (onChange) onOpenAddSheet?.();
                  }}
                  style={{ color: inputBarIconColor }}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 hover:opacity-80 p-0.5 transition-opacity shrink-0 cursor-pointer flex items-center justify-center"
                  title={language === 'id' ? 'Stiker' : 'Sticker'}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-current shrink-0">
                    <path d="M9.5 3H14.5C18.0899 3 21 5.91015 21 9.5V12.2C21 17.0601 17.0601 21 12.2 21H9.5C5.91015 21 3 18.0899 3 14.5V9.5C3 5.91015 5.91015 3 9.5 3Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M12.2 20.8C12.6 19.8 12.7 18.6 12.7 17.2C12.7 14.3 14.3 12.7 17.2 12.7C18.6 12.7 19.8 12.6 20.8 12.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              )}
            </div>

            {hasDraft ? (
              <button
                type="button"
                onPointerDown={onChange ? stopCanvasDrag : undefined}
                onMouseDown={(e) => {
                  e.preventDefault();
                  stopCanvasDrag(e);
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  handleSendDraftWithSide(activeSendSide);
                }}
                onDoubleClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setIsSendChooserOpen(true);
                }}
                style={{ backgroundColor: activeIconColor || '#007AFF' }}
                className="no-drag w-8 h-8 rounded-full flex items-center justify-center transition-all shrink-0 cursor-pointer shadow-xs ml-0.5 hover:opacity-90 active:scale-95"
                title={
                  language === 'id'
                    ? `Kirim (${activeSendSide === 'outgoing' ? 'Saya' : activeSendMember || 'Anda'} • ${formatChatTime(draftSendTime, '12.00')})`
                    : `Send (${activeSendSide === 'outgoing' ? 'Me' : activeSendMember || 'You'} • ${formatChatTime(draftSendTime, '12.00')})`
                }
              >
                <svg
                  className="w-3.5 h-3.5 ml-0.5"
                  style={{ fill: getSendBtnContrastText('#007AFF') }}
                  viewBox="0 0 24 24"
                >
                  <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                </svg>
              </button>
            ) : (
              <div
                style={{ color: inputBarIconColor }}
                className="flex items-center space-x-1.5 shrink-0"
              >
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (onChange) onOpenAddSheet?.();
                  }}
                  style={{ color: inputBarIconColor }}
                  className="p-0.5 hover:opacity-80 transition-opacity cursor-pointer flex items-center justify-center"
                  title={language === 'id' ? 'Kamera' : 'Camera'}
                >
                  <svg className="w-5 h-5 fill-none stroke-current" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                    <circle cx="12" cy="13" r="3.75" />
                    <circle cx="18" cy="10" r="0.9" fill="currentColor" stroke="none" />
                  </svg>
                </button>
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
                  className="no-drag hover:opacity-80 p-0.5 transition-opacity cursor-pointer"
                  title={language === 'id' ? 'Kirim Pesan Suara' : 'Send Voice Note'}
                >
                  <svg className="w-5 h-5 fill-none stroke-current" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                    <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                    <line x1="12" y1="19" x2="12" y2="23" />
                  </svg>
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
