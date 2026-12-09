import React from 'react';
import { LineChatData } from '../../../../types';
import { ChatVoiceNoteDrawer, ChatVoiceNoteSendPayload } from '../../../../components/ChatVoiceNoteDrawer';
import { LiveChatSendChooser } from '../../../../components/LiveChatSendChooser';
import { formatChatTime } from '../../../../utils/chatTimeUtils';
import { stopCanvasDrag, triggerImageFilePicker } from '../../../../components/InlinePreviewControls';

interface LineInputBarProps {
  data: LineChatData;
  isId: boolean;
  isDarkCanvas: boolean;
  activeThemePreset: string;
  outerInputBarStyle: React.CSSProperties;
  inputBoxStyle: React.CSSProperties;
  inputTextColor: string;
  unifiedBottomIconColor: string;
  isVoiceDrawerOpen: boolean;
  setIsVoiceDrawerOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isSendChooserOpen: boolean;
  setIsSendChooserOpen: React.Dispatch<React.SetStateAction<boolean>>;
  activeSendSide: 'incoming' | 'outgoing' | null;
  setActiveSendSide: React.Dispatch<React.SetStateAction<'incoming' | 'outgoing' | null>>;
  activeSendMember: string | null;
  setActiveSendMember: React.Dispatch<React.SetStateAction<string | null>>;
  draftSendTime: string;
  setDraftSendTime: React.Dispatch<React.SetStateAction<string>>;
  groupMemberNames: string[];
  composerInputRef: React.RefObject<HTMLInputElement | null>;
  composerPillRef: React.RefObject<HTMLDivElement | null>;
  onOpenAddSheet: () => void;
  onQuickSendImage?: (url: string) => void;
  onSendWithSide: (side: 'incoming' | 'outgoing', memberOverride?: string) => void;
  onSendVoiceNote: (payload: ChatVoiceNoteSendPayload) => void;
  onSendButtonClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onSendButtonDoubleClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onChange?: (updated: LineChatData) => void;
}

export const LineInputBar: React.FC<LineInputBarProps> = ({
  data,
  isId,
  isDarkCanvas,
  activeThemePreset,
  outerInputBarStyle,
  inputBoxStyle,
  inputTextColor,
  unifiedBottomIconColor,
  isVoiceDrawerOpen,
  setIsVoiceDrawerOpen,
  isSendChooserOpen,
  setIsSendChooserOpen,
  activeSendSide,
  setActiveSendSide,
  activeSendMember,
  setActiveSendMember,
  draftSendTime,
  setDraftSendTime,
  groupMemberNames,
  composerInputRef,
  composerPillRef,
  onOpenAddSheet,
  onQuickSendImage,
  onSendWithSide,
  onSendVoiceNote,
  onSendButtonClick,
  onSendButtonDoubleClick,
  onChange,
}) => {
  const { inputText = '', inputPlaceholder = 'Aa', isGroupChat = false } = data;
  const resolvedSide = activeSendSide || 'outgoing';

  return (
    <div className="px-2.5 py-2 z-20 shrink-0 backdrop-blur-md border-0" style={outerInputBarStyle}>
      <ChatVoiceNoteDrawer
        isOpen={isVoiceDrawerOpen}
        onClose={() => setIsVoiceDrawerOpen(false)}
        onSendVoiceNote={onSendVoiceNote}
        activeSide={resolvedSide}
        onSelectSide={(side) => {
          setActiveSendSide(side);
          if (side === 'outgoing') setActiveSendMember(null);
        }}
        sendTime={draftSendTime}
        onChangeSendTime={(val) => setDraftSendTime(val)}
        showTimePicker={true}
        isGroupChat={isGroupChat}
        groupMembers={groupMemberNames}
        activeSenderName={activeSendMember}
        onSelectGroupMember={(member) => {
          setActiveSendMember(member);
          setActiveSendSide('incoming');
        }}
        theme={isDarkCanvas ? 'dark' : 'light'}
        accentColor={unifiedBottomIconColor}
        className="mb-2"
      />
      <div className="flex items-center space-x-2">
        {/* Plus (+) Button */}
        <button
          type="button"
          onPointerDown={onChange ? stopCanvasDrag : undefined}
          onMouseDown={(e) => {
            e.preventDefault();
            if (onChange) stopCanvasDrag(e);
          }}
          onClick={(e) => {
            e.stopPropagation();
            if (onChange) onOpenAddSheet();
          }}
          className="no-drag hover:opacity-80 transition-opacity shrink-0 cursor-pointer p-0.5 flex items-center justify-center"
          style={{ color: unifiedBottomIconColor }}
          title={isId ? 'Tambah lampiran atau tipe pesan' : 'Add attachment or message type'}
        >
          <svg className="w-6 h-6 stroke-current fill-none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
            <line x1="12" y1="4" x2="12" y2="20" />
            <line x1="4" y1="12" x2="20" y2="12" />
          </svg>
        </button>

        {/* Camera Icon */}
        <button
          type="button"
          onPointerDown={onChange ? stopCanvasDrag : undefined}
          onMouseDown={onChange ? stopCanvasDrag : undefined}
          onClick={(e) => {
            e.stopPropagation();
            if (onChange && onQuickSendImage) {
              triggerImageFilePicker((url) => onQuickSendImage(url));
            }
          }}
          className="no-drag hover:opacity-75 transition-opacity shrink-0 cursor-pointer p-0.5"
          style={{ color: unifiedBottomIconColor }}
          title={isId ? 'Kamera' : 'Camera'}
        >
          <svg className="w-6 h-6 stroke-current fill-none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
            <circle cx="12" cy="13" r="4" />
          </svg>
        </button>

        {/* Gallery Icon */}
        <button
          type="button"
          onPointerDown={onChange ? stopCanvasDrag : undefined}
          onMouseDown={onChange ? stopCanvasDrag : undefined}
          onClick={(e) => {
            e.stopPropagation();
            if (onChange && onQuickSendImage) {
              triggerImageFilePicker((url) => onQuickSendImage(url));
            }
          }}
          className="no-drag hover:opacity-75 transition-opacity shrink-0 cursor-pointer p-0.5"
          style={{ color: unifiedBottomIconColor }}
          title={isId ? 'Galeri' : 'Gallery'}
        >
          <svg className="w-6 h-6 stroke-current fill-none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
            <rect x="3" y="3" width="18" height="18" rx="3" ry="3" />
            <path d="M3 19l5-8.5 4.5 5.5 3.5-4 5 7" />
          </svg>
        </button>

        {/* Text Input Pill Container */}
        <div
          ref={composerPillRef}
          onPointerDown={onChange ? stopCanvasDrag : undefined}
          onClick={(e) => {
            if (!onChange) return;
            e.stopPropagation();
            setIsSendChooserOpen(true);
            composerInputRef.current?.focus();
          }}
          onDoubleClick={(e) => {
            if (!onChange) return;
            e.stopPropagation();
            setIsSendChooserOpen(true);
          }}
          className={`no-drag flex-1 min-w-0 border rounded-full px-3.5 py-1.5 flex items-center space-x-2 backdrop-blur-xs transition-colors cursor-text ${
            activeThemePreset === 'pastel-pink' ||
            activeThemePreset === 'soft-sage' ||
            activeThemePreset === 'yellow-green' ||
            activeThemePreset === 'pastel-purple' ||
            activeThemePreset === 'wine' ||
            activeThemePreset === 'soft-red' ||
            activeThemePreset === 'peach-cream' ||
            activeThemePreset === 'pastel-blue'
              ? 'shadow-none'
              : 'shadow-2xs'
          }`}
          style={inputBoxStyle}
        >
          <input
            ref={composerInputRef}
            type="text"
            value={inputText}
            onChange={(e) => {
              if (onChange) onChange({ ...data, inputText: e.target.value });
            }}
            onFocus={() => {
              if (onChange) setIsSendChooserOpen(true);
            }}
            onClick={(e) => {
              e.stopPropagation();
              if (onChange) setIsSendChooserOpen(true);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && (inputText || '').trim()) {
                e.preventDefault();
                onSendWithSide(resolvedSide);
              } else if (e.key === 'Escape') {
                setIsSendChooserOpen(false);
              }
            }}
            placeholder={inputPlaceholder && inputPlaceholder !== 'Message' ? inputPlaceholder : 'Aa'}
            style={{ color: inputTextColor }}
            className={`w-full bg-transparent border-none outline-none text-[14px] ${
              activeThemePreset === 'wine' || activeThemePreset === 'soft-red'
                ? 'placeholder:text-[#FFF1F4]/50'
                : activeThemePreset === 'peach-cream'
                ? 'placeholder:text-[#5F4A45]/50'
                : activeThemePreset === 'soft-sage' || activeThemePreset === 'yellow-green'
                ? 'placeholder:text-[#334155]/50'
                : isDarkCanvas
                ? 'placeholder:text-white/40'
                : 'placeholder:text-slate-400'
            } p-0 font-medium`}
          />

          <button
            type="button"
            onPointerDown={onChange ? stopCanvasDrag : undefined}
            onClick={(e) => {
              e.stopPropagation();
              if (onChange) onOpenAddSheet();
            }}
            className="no-drag hover:opacity-80 transition-colors shrink-0 cursor-pointer"
            style={{ color: unifiedBottomIconColor }}
            title={isId ? 'Stiker / Emoji' : 'Sticker / Emoji'}
          >
            <svg className="w-5 h-5 stroke-current fill-none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" />
              <path d="M8 14s1.5 2 4 2 4-2 4-2" />
              <line x1="9" y1="9" x2="9.01" y2="9" strokeWidth="3" />
              <line x1="15" y1="9" x2="15.01" y2="9" strokeWidth="3" />
            </svg>
          </button>
        </div>

        {/* Microphone Icon or Send Button */}
        <div className="relative shrink-0">
          <LiveChatSendChooser
            mode="you-me-time"
            isOpen={isSendChooserOpen}
            onClose={() => setIsSendChooserOpen(false)}
            onSendLeft={() => onSendWithSide('incoming')}
            onSendRight={() => onSendWithSide('outgoing')}
            activeSide={resolvedSide}
            onSelectSide={(side) => {
              setActiveSendSide(side);
              if (side === 'outgoing') setActiveSendMember(null);
            }}
            sendTime={draftSendTime}
            onChangeSendTime={(val) => setDraftSendTime(val)}
            onConfirm={() => {
              setDraftSendTime((cur) => formatChatTime(cur, '12.00'));
              setIsSendChooserOpen(false);
              requestAnimationFrame(() => composerInputRef.current?.focus());
            }}
            theme={isDarkCanvas ? 'dark' : 'light'}
            accentColor={unifiedBottomIconColor}
            composerRef={composerPillRef}
            isGroupChat={isGroupChat}
            groupMembers={groupMemberNames}
            activeSenderName={activeSendMember}
            onSelectGroupMember={(member) => {
              setActiveSendMember(member);
              setActiveSendSide('incoming');
            }}
          />
          {(inputText || '').trim() ? (
            <button
              type="button"
              onPointerDown={onChange ? stopCanvasDrag : undefined}
              onMouseDown={(e) => {
                e.preventDefault();
                if (onChange) stopCanvasDrag(e);
              }}
              onClick={onSendButtonClick}
              onDoubleClick={onSendButtonDoubleClick}
              style={{
                backgroundColor: unifiedBottomIconColor,
                color: (() => {
                  const raw = (unifiedBottomIconColor || '#00B900').trim();
                  const hm = raw.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
                  if (hm) {
                    const h = hm[1].length === 3 ? hm[1].split('').map((c) => c + c).join('') : hm[1];
                    const n = parseInt(h, 16);
                    return (0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255 > 0.6 ? '#18181B' : '#FFFFFF';
                  }
                  return '#FFFFFF';
                })(),
              }}
              className="no-drag w-7 h-7 rounded-full flex items-center justify-center transition-transform shrink-0 cursor-pointer shadow-xs hover:scale-105 active:scale-95"
              title={
                isId
                  ? `Kirim (${resolvedSide === 'outgoing' ? 'Saya' : activeSendMember || 'Kamu'} • ${formatChatTime(draftSendTime, '12.00')})`
                  : `Send (${resolvedSide === 'outgoing' ? 'Me' : activeSendMember || 'You'} • ${formatChatTime(draftSendTime, '12.00')})`
              }
            >
              <svg className="w-3.5 h-3.5 fill-current ml-0.5" viewBox="0 0 24 24">
                <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
              </svg>
            </button>
          ) : (
            <button
              type="button"
              onPointerDown={onChange ? stopCanvasDrag : undefined}
              onMouseDown={(e) => {
                e.preventDefault();
                if (onChange) stopCanvasDrag(e);
              }}
              onClick={(e) => {
                if (!onChange) return;
                e.stopPropagation();
                setIsSendChooserOpen(false);
                setIsVoiceDrawerOpen((prev) => !prev);
              }}
              onDoubleClick={(e) => {
                if (!onChange) return;
                e.stopPropagation();
                setIsVoiceDrawerOpen(false);
                setIsSendChooserOpen(true);
              }}
              className="no-drag hover:opacity-75 transition-opacity shrink-0 cursor-pointer p-0.5"
              style={{ color: unifiedBottomIconColor }}
              title={isId ? 'Kirim Voice Note (Pilih Kamu / Saya)' : 'Send Voice Note (Choose You / Me)'}
            >
              <svg className="w-6 h-6 stroke-current fill-none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <rect x="9" y="2" width="6" height="11" rx="3" ry="3" />
                <path d="M19 10v1a7 7 0 0 1-14 0v-1" />
                <line x1="12" y1="18" x2="12" y2="22" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
