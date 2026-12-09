import React from 'react';
import { TikTokDMMessage } from '../../../types';
import {
  Play,
  Pause,
  Image as ImageIcon,
  Smile,
  Plus,
  User,
  Video,
  Check,
  CheckCheck,
  Trash2,
  Ban,
} from 'lucide-react';
import { ChatBubbleShiftControls } from '../../../components/ChatBubbleShiftControls';
import {
  renderChatFormattedTextWithAppleEmojis,
  renderFormattedTextWithAppleEmojis,
  renderIosEmojis,
} from '../../../utils/emojiUtils';
import {
  ChatCallCard,
  ChatDocumentCard,
  ChatLocationCard,
  ChatReactionBadge,
  ChatTypingBubble,
  ChatViewOnceCard,
} from '../../../components/ChatRichAttachments';
import { DEFAULT_VOICE_BARS } from '../../../utils/tiktokDmHelpers';
import { triggerImageFilePicker, stopCanvasDrag } from '../../../components/InlinePreviewControls';
import { normalizeColor } from '../../../utils/colorUtils';
import { ResolvedTikTokDMTheme, TikTokShareArrow } from './TikTokDMIcons';

interface DragControlsSubset {
  activeBubbleIndex: number | null;
  setActiveBubbleIndex: (idx: number | null) => void;
  handleDragStart: (idx: number, e: React.DragEvent) => void;
  handleDragOver: (idx: number, e: React.DragEvent) => void;
  handleDrop: (idx: number, e: React.DragEvent) => void;
  handleDragEnd: () => void;
  handleTouchStart: (idx: number, e: React.TouchEvent) => void;
  handleTouchMove: (idx: number, e: React.TouchEvent) => void;
  handleTouchEnd: () => void;
  getTouchSlideStyle: (idx: number) => React.CSSProperties | null | undefined;
  getDropIndicatorClass: (idx: number) => string;
}

interface TikTokDMMessageRowProps {
  msg: TikTokDMMessage;
  safeIdx: number;
  messages: TikTokDMMessage[];
  theme: ResolvedTikTokDMTheme;
  isId: boolean;
  isPip: boolean;
  canEdit: boolean;
  scaleFont: (px: number) => string;
  isGroupChat: boolean;
  groupAv1: string;
  groupSenderNameMode: 'auto' | 'on' | 'off';
  chatPartnerName: string;
  chatPartnerUsername: string;
  chatPartnerAvatar: string;
  sameSenderGap: number;
  differentSenderGap: number;
  bubbleRoundness: number;
  imageSize: number;
  messageTextSize: number;
  bubbleMaxWidth: number;
  showSeenStatus: boolean;
  seenText: string;
  lastOutgoingIdx: number;
  editingId: string | null;
  editingText: string;
  setEditingText: (val: string) => void;
  setEditingId: (val: string | null) => void;
  editingTimeId: string | null;
  editingTimeValue: string;
  setEditingTimeValue: (val: string) => void;
  setEditingTimeId: (val: string | null) => void;
  menuIsOpen: boolean;
  activeVideoModalId: string | null;
  setActiveVideoModalId: (val: string | null) => void;
  playingVoiceId: string | null;
  setPlayingVoiceId: (val: string | null) => void;
  voiceProgress: number;
  setVoiceProgress: (val: number) => void;
  dragControls: DragControlsSubset;
  getBubbleMenuTriggerProps: (msgId: string, msgIndex: number) => Record<string, unknown>;
  clearSingleClickTimer: () => void;
  singleClickTimerRef: React.MutableRefObject<number | null>;
  onStartEditing: (msgId: string, currentText: string) => void;
  onSaveEditing: (msgId: string, newText: string) => void;
  onStartTimeEditing: (timeKey: string, currentVal: string) => void;
  onSaveTimeEditing: (msgIdx: number, field: 'timestamp' | 'time', nextVal: string) => void;
  onMoveMessageUp: (index: number) => void;
  onMoveMessageDown: (index: number) => void;
  onToggleMessageSide: (index: number) => void;
  onDeleteMessage: (index: number) => void;
  onClearReaction: (msgIndex: number) => void;
  onUpdateAvatarForIncoming: (msgIndex: number, senderName: string | undefined, url: string) => void;
}

export const TikTokDMMessageRow: React.FC<TikTokDMMessageRowProps> = ({
  msg,
  safeIdx,
  messages,
  theme,
  isId,
  isPip,
  canEdit,
  scaleFont,
  isGroupChat,
  groupAv1,
  groupSenderNameMode,
  chatPartnerName,
  chatPartnerUsername,
  chatPartnerAvatar,
  sameSenderGap,
  differentSenderGap,
  bubbleRoundness,
  imageSize,
  messageTextSize,
  bubbleMaxWidth,
  showSeenStatus,
  seenText,
  lastOutgoingIdx,
  editingId,
  editingText,
  setEditingText,
  setEditingId,
  editingTimeId,
  editingTimeValue,
  setEditingTimeValue,
  setEditingTimeId,
  menuIsOpen,
  activeVideoModalId,
  setActiveVideoModalId,
  playingVoiceId,
  setPlayingVoiceId,
  voiceProgress,
  setVoiceProgress,
  dragControls,
  getBubbleMenuTriggerProps,
  clearSingleClickTimer,
  singleClickTimerRef,
  onStartEditing,
  onSaveEditing,
  onStartTimeEditing,
  onSaveTimeEditing,
  onMoveMessageUp,
  onMoveMessageDown,
  onToggleMessageSide,
  onDeleteMessage,
  onClearReaction,
  onUpdateAvatarForIncoming,
}) => {
  const {
    isDark,
    outgoingBg,
    outgoingText,
    incomingBg,
    incomingText,
    customSecTextColor,
    mutedText,
  } = theme;

  const isMe = msg.sender === 'me';

  const isSameGroupSender = (a: TikTokDMMessage | null, b: TikTokDMMessage | null): boolean => {
    if (!a || !b) return false;
    if (a.sender !== b.sender) return false;
    if (a.type === 'system' || a.type === 'timestamp' || b.type === 'system' || b.type === 'timestamp') {
      return false;
    }
    if (isGroupChat && a.sender === 'them') {
      return (a.senderName || '').trim().toLowerCase() === (b.senderName || '').trim().toLowerCase();
    }
    return true;
  };

  const prevMsg = safeIdx > 0 ? messages[safeIdx - 1] : null;
  const nextMsg = safeIdx < messages.length - 1 ? messages[safeIdx + 1] : null;
  const isPrevSameSender = isSameGroupSender(prevMsg, msg);
  const isNextSameSender = isSameGroupSender(msg, nextMsg);
  const marginTopVal =
    safeIdx === 0
      ? 0
      : isPrevSameSender
      ? sameSenderGap ?? 2
      : differentSenderGap ?? 10;

  // 1. SYSTEM MESSAGE
  if (msg.type === 'system') {
    return (
      <div
        data-chat-msg-idx={safeIdx}
        {...getBubbleMenuTriggerProps(msg.id || String(safeIdx), safeIdx)}
        className="group relative w-full flex justify-center text-center my-2 select-none cursor-pointer"
      >
        <span
          style={{ color: customSecTextColor, fontSize: scaleFont(11.5) }}
          className={`font-medium tracking-tight ${!customSecTextColor ? mutedText : ''}`}
        >
          {renderIosEmojis(msg.text || (isId ? 'Cerita tidak tersedia.' : 'Story unavailable.'))}
        </span>
      </div>
    );
  }

  // 2. TIMESTAMP / DATE DIVIDER (Click directly to edit inline)
  if (msg.type === 'timestamp') {
    const tsKey = `ts-${msg.id || safeIdx}`;
    const isEditingTs = editingTimeId === tsKey;
    const displayTs = msg.timestamp || (isId ? 'Hari ini 21:06' : 'Today 9:06 PM');
    return (
      <div
        data-chat-msg-idx={safeIdx}
        {...getBubbleMenuTriggerProps(msg.id || String(safeIdx), safeIdx)}
        className="group relative flex justify-center my-3 select-none cursor-pointer"
      >
        {isEditingTs && canEdit ? (
          <span
            data-html2canvas-ignore="true"
            data-export-ignore="true"
            onPointerDown={stopCanvasDrag}
            onMouseDown={stopCanvasDrag}
            onClick={(e) => e.stopPropagation()}
            className={`no-drag inline-flex items-center gap-1 rounded-lg px-2 py-0.5 border shadow-md ${
              isDark
                ? 'bg-[#18181B] border-purple-500 text-white'
                : 'bg-white border-purple-500 text-slate-900'
            }`}
          >
            <input
              type="text"
              autoFocus
              value={editingTimeValue}
              onChange={(e) => setEditingTimeValue(e.target.value)}
              onBlur={() => onSaveTimeEditing(safeIdx, 'timestamp', editingTimeValue.trim())}
              onKeyDown={(e) => {
                e.stopPropagation();
                if (e.key === 'Enter') {
                  e.preventDefault();
                  onSaveTimeEditing(safeIdx, 'timestamp', editingTimeValue.trim());
                } else if (e.key === 'Escape') {
                  e.preventDefault();
                  setEditingTimeId(null);
                }
              }}
              className="w-28 bg-transparent text-[11px] font-medium text-center outline-none"
            />
            <button
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                onSaveTimeEditing(safeIdx, 'timestamp', editingTimeValue.trim());
              }}
              className="p-0.5 rounded bg-purple-600 text-white hover:bg-purple-500 cursor-pointer"
            >
              <Check className="w-3 h-3" />
            </button>
            <button
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                setEditingTimeId(null);
                onDeleteMessage(safeIdx);
              }}
              className="p-0.5 rounded text-rose-500 hover:bg-rose-500/15 cursor-pointer"
            >
              <Trash2 className="w-3 h-3" />
            </button>
          </span>
        ) : (
          <span
            onPointerDown={canEdit ? stopCanvasDrag : undefined}
            onMouseDown={canEdit ? stopCanvasDrag : undefined}
            onClick={(e) => {
              if (!canEdit || isPip || menuIsOpen) return;
              e.stopPropagation();
              dragControls.setActiveBubbleIndex(safeIdx);
              clearSingleClickTimer();
              singleClickTimerRef.current = window.setTimeout(() => {
                singleClickTimerRef.current = null;
                onStartTimeEditing(tsKey, displayTs);
              }, 220);
            }}
            style={{ color: customSecTextColor, fontSize: scaleFont(11.5) }}
            title={
              canEdit
                ? isId
                  ? 'Klik untuk edit jam • Klik 2x untuk menu'
                  : 'Click to edit time • Double-click for menu'
                : undefined
            }
            className={`font-medium tracking-tight ${
              canEdit ? 'no-drag cursor-text hover:underline' : ''
            } ${!customSecTextColor ? mutedText : ''}`}
          >
            {displayTs}
          </span>
        )}
      </div>
    );
  }

  const resolvedIncomingAvatar = (() => {
    if (msg.senderAvatar && msg.senderAvatar.trim() !== '') return msg.senderAvatar.trim();
    if (isGroupChat && msg.senderName && msg.senderName.trim() !== '') {
      const targetKey = msg.senderName.trim().toLowerCase();
      const matched = messages.find(
        (m) =>
          m.sender === 'them' &&
          m.senderName?.trim().toLowerCase() === targetKey &&
          m.senderAvatar &&
          m.senderAvatar.trim() !== ''
      );
      if (matched?.senderAvatar) return matched.senderAvatar.trim();
    }
    return (isGroupChat ? groupAv1 || chatPartnerAvatar : chatPartnerAvatar) || '';
  })();

  const effectiveMsgSenderMode =
    msg.senderNameMode && msg.senderNameMode !== 'inherit'
      ? msg.senderNameMode
      : groupSenderNameMode;
  const showGroupSenderName =
    Boolean(isGroupChat) &&
    !isMe &&
    effectiveMsgSenderMode !== 'off' &&
    (effectiveMsgSenderMode === 'on' || !isPrevSameSender);
  const effectiveSenderColor = msg.senderColor
    ? normalizeColor(msg.senderColor)
    : customSecTextColor || (isDark ? '#a3a3a3' : '#6E717C');

  const renderSenderNameHeader = () =>
    showGroupSenderName && (
      <span
        style={{ color: effectiveSenderColor, fontSize: scaleFont(11) }}
        className="font-medium leading-tight mb-0.5 ml-9 select-none"
      >
        {renderIosEmojis(msg.senderName?.trim() || (isId ? 'Pengirim' : 'Sender'))}
      </span>
    );

  const renderIncomingAvatar = () =>
    !isMe && (
      <div className="w-7 h-7 shrink-0 mb-0.5">
        {!isNextSameSender ? (
          <div
            onPointerDown={canEdit ? stopCanvasDrag : undefined}
            onMouseDown={canEdit ? stopCanvasDrag : undefined}
            onClick={(e) => {
              if (!canEdit) return;
              e.stopPropagation();
              triggerImageFilePicker((url) =>
                onUpdateAvatarForIncoming(safeIdx, msg.senderName, url)
              );
            }}
            title={
              canEdit
                ? isId
                  ? 'Klik untuk ganti foto pengirim'
                  : 'Click to change sender photo'
                : undefined
            }
            className={`w-7 h-7 rounded-full overflow-hidden flex items-center justify-center border ${
              isDark
                ? 'bg-neutral-900 border-neutral-800 text-neutral-500'
                : 'bg-neutral-100 border-neutral-200 text-neutral-400'
            } ${canEdit ? 'no-drag cursor-pointer hover:opacity-85 transition-opacity' : ''}`}
          >
            {resolvedIncomingAvatar ? (
              <img src={resolvedIncomingAvatar} alt="" className="w-full h-full object-cover" />
            ) : (
              <User className="w-4 h-4 opacity-40" />
            )}
          </div>
        ) : (
          <div className="w-7 h-7" />
        )}
      </div>
    );

  const isSeenVisible =
    isMe &&
    (msg.showSeen !== undefined
      ? msg.showSeen
      : showSeenStatus === true && safeIdx === lastOutgoingIdx);
  const rawSeenVal =
    msg.seenText !== undefined && msg.seenText !== '' ? msg.seenText : seenText ?? '';
  const effectiveSeenText =
    rawSeenVal.trim() !== ''
      ? rawSeenVal
      : isId
      ? 'Dilihat 56m lalu'
      : 'Seen 56m ago';

  const renderStatusIndicator = () => {
    if (!isMe) return null;
    const hasIconStatus = Boolean(msg.messageStatus && msg.messageStatus !== 'none');
    if (!hasIconStatus && !isSeenVisible) return null;
    const label =
      msg.messageStatus === 'seen'
        ? isId
          ? 'Dilihat'
          : 'Seen'
        : msg.messageStatus === 'delivered'
        ? isId
          ? 'Terkirim'
          : 'Delivered'
        : isId
        ? 'Terkirim'
        : 'Sent';
    return (
      <div className="flex flex-col items-end">
        {hasIconStatus && (
          <span
            style={{ color: customSecTextColor }}
            className={`mt-0.5 text-[10px] font-medium flex items-center gap-0.5 select-none ${
              !customSecTextColor ? mutedText : ''
            }`}
          >
            {msg.messageStatus === 'seen' || msg.messageStatus === 'delivered' ? (
              <CheckCheck
                className={`w-3 h-3 ${msg.messageStatus === 'seen' ? 'text-[#20D5EC]' : ''}`}
              />
            ) : (
              <Check className="w-3 h-3" />
            )}
            <span>{label}</span>
          </span>
        )}
        {isSeenVisible && (
          <span
            style={{ color: customSecTextColor, fontSize: scaleFont(11) }}
            className={`mt-0.5 font-normal leading-tight select-none ${
              !customSecTextColor ? mutedText : ''
            }`}
          >
            {effectiveSeenText}
          </span>
        )}
      </div>
    );
  };

  const renderOptionalTimeHeader = () => {
    if (!msg.time || msg.time.trim() === '') return null;
    const timeKey = `opt-time-${msg.id || safeIdx}`;
    const isEditingOptTime = editingTimeId === timeKey;
    return (
      <div className="w-full flex justify-center text-center my-2 select-none">
        {isEditingOptTime && canEdit ? (
          <span
            data-html2canvas-ignore="true"
            data-export-ignore="true"
            onPointerDown={stopCanvasDrag}
            onMouseDown={stopCanvasDrag}
            onClick={(e) => e.stopPropagation()}
            className={`no-drag inline-flex items-center gap-1 rounded-lg px-2 py-0.5 border shadow-md ${
              isDark
                ? 'bg-[#18181B] border-purple-500 text-white'
                : 'bg-white border-purple-500 text-slate-900'
            }`}
          >
            <input
              type="text"
              autoFocus
              value={editingTimeValue}
              onChange={(e) => setEditingTimeValue(e.target.value)}
              onBlur={() => onSaveTimeEditing(safeIdx, 'time', editingTimeValue.trim())}
              onKeyDown={(e) => {
                e.stopPropagation();
                if (e.key === 'Enter') {
                  e.preventDefault();
                  onSaveTimeEditing(safeIdx, 'time', editingTimeValue.trim());
                } else if (e.key === 'Escape') {
                  e.preventDefault();
                  setEditingTimeId(null);
                }
              }}
              className="w-24 bg-transparent text-[10.5px] font-medium text-center outline-none"
            />
            <button
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                onSaveTimeEditing(safeIdx, 'time', editingTimeValue.trim());
              }}
              className="p-0.5 rounded bg-purple-600 text-white hover:bg-purple-500 cursor-pointer"
            >
              <Check className="w-2.5 h-2.5" />
            </button>
            <button
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                onSaveTimeEditing(safeIdx, 'time', '');
              }}
              className="p-0.5 rounded text-rose-500 hover:bg-rose-500/15 cursor-pointer"
            >
              <Trash2 className="w-2.5 h-2.5" />
            </button>
          </span>
        ) : (
          <span
            onPointerDown={canEdit ? stopCanvasDrag : undefined}
            onMouseDown={canEdit ? stopCanvasDrag : undefined}
            onClick={(e) => {
              if (!canEdit || isPip) return;
              e.stopPropagation();
              onStartTimeEditing(timeKey, msg.time || '');
            }}
            style={{ color: customSecTextColor, fontSize: scaleFont(10.5) }}
            title={canEdit ? (isId ? 'Klik untuk edit jam' : 'Click to edit time') : undefined}
            className={`font-medium tracking-wide ${
              canEdit ? 'no-drag cursor-text hover:underline' : ''
            } ${!customSecTextColor ? mutedText : ''}`}
          >
            {msg.time}
          </span>
        )}
      </div>
    );
  };

  const renderReaction = () =>
    msg.reactionEmoji ? (
      <ChatReactionBadge
        emoji={msg.reactionEmoji}
        isOutgoing={isMe}
        isDark={isDark}
        onClick={
          canEdit
            ? (e) => {
                e.stopPropagation();
                onClearReaction(safeIdx);
              }
            : undefined
        }
        title={isId ? 'Klik untuk hapus reaksi' : 'Click to remove reaction'}
      />
    ) : null;

  const isSelectedBubble =
    dragControls.activeBubbleIndex === safeIdx &&
    !menuIsOpen &&
    editingId !== (msg.id || String(safeIdx));

  const sharedDragProps = {
    'data-chat-msg-idx': safeIdx,
    draggable: editingId === null && !isPip,
    onDragStart: (e: React.DragEvent) => dragControls.handleDragStart(safeIdx, e),
    onDragOver: (e: React.DragEvent) => dragControls.handleDragOver(safeIdx, e),
    onDrop: (e: React.DragEvent) => dragControls.handleDrop(safeIdx, e),
    onDragEnd: dragControls.handleDragEnd,
    onTouchStart: (e: React.TouchEvent) => dragControls.handleTouchStart(safeIdx, e),
    onTouchMove: (e: React.TouchEvent) => dragControls.handleTouchMove(safeIdx, e),
    onTouchEnd: dragControls.handleTouchEnd,
    onClick: (e: React.MouseEvent) => {
      e.stopPropagation();
    },
    style: dragControls.getTouchSlideStyle(safeIdx) || undefined,
  };

  // 2B. RECALLED / UNSENT MESSAGE OVERRIDE
  if (msg.isRecalled && msg.type !== 'deleted') {
    return (
      <>
        {renderOptionalTimeHeader()}
        <div style={{ marginTop: `${marginTopVal}px` }} className="flex flex-col w-full">
          {renderSenderNameHeader()}
          <div
            data-chat-msg-idx={safeIdx}
            {...getBubbleMenuTriggerProps(msg.id || String(safeIdx), safeIdx)}
            className={`flex items-end space-x-2 w-full transition-all ${
              isMe ? 'justify-end' : 'justify-start'
            }`}
          >
            {renderIncomingAvatar()}
            <div
              style={{
                background: isMe ? outgoingBg : incomingBg,
                color: isMe ? outgoingText : incomingText,
                borderRadius: `${bubbleRoundness ?? 20}px`,
                fontSize: scaleFont(Math.max(11, messageTextSize - 1.5)),
              }}
              className="relative group px-3.5 py-2 italic opacity-75 flex items-center gap-1.5 cursor-pointer"
            >
              <ChatBubbleShiftControls
                isOutgoing={isMe}
                canMoveUp={safeIdx > 0}
                canMoveDown={safeIdx < messages.length - 1}
                onMoveUp={() => onMoveMessageUp(safeIdx)}
                onMoveDown={() => onMoveMessageDown(safeIdx)}
                onToggleSide={() => onToggleMessageSide(safeIdx)}
                onDelete={() => onDeleteMessage(safeIdx)}
                position={safeIdx === 0 ? 'bottom' : 'top'}
                isSelected={isSelectedBubble}
                theme={isDark ? 'dark' : 'light'}
                platform="tiktok"
              />
              <Ban className="w-3.5 h-3.5 shrink-0 opacity-75" />
              <span>{isId ? 'Pesan ini telah ditarik' : 'This message was unsent'}</span>
            </div>
          </div>
        </div>
      </>
    );
  }

  // 3. SHARED TIKTOK VIDEO
  if (msg.type === 'video') {
    return (
      <>
        {renderOptionalTimeHeader()}
        <div style={{ marginTop: `${marginTopVal}px` }} className="flex flex-col w-full">
          {renderSenderNameHeader()}
          <div
            {...sharedDragProps}
            className={`flex flex-col w-full transition-all ${
              isMe ? 'items-end' : 'items-start'
            } ${dragControls.getDropIndicatorClass(safeIdx)}`}
          >
            {msg.showShareLabel !== false && (
              <span
                className={`text-[12px] font-normal mb-1.5 ${mutedText} ${
                  isMe ? 'pr-2' : 'pl-9'
                }`}
              >
                {msg.shareLabel ||
                  (isId ? 'Membagikan postingan ini sebagai tautan' : 'Shared this post as a link')}
              </span>
            )}

            <div className="flex items-end space-x-2 relative group">
              {renderIncomingAvatar()}
              <div
                {...getBubbleMenuTriggerProps(msg.id || String(safeIdx), safeIdx)}
                className="relative w-[205px] sm:w-[220px] aspect-[9/13] rounded-[20px] overflow-hidden shadow-md bg-neutral-900 shrink-0 border border-black/10 cursor-pointer"
              >
                <ChatBubbleShiftControls
                  isOutgoing={isMe}
                  canMoveUp={safeIdx > 0}
                  canMoveDown={safeIdx < messages.length - 1}
                  onMoveUp={() => onMoveMessageUp(safeIdx)}
                  onMoveDown={() => onMoveMessageDown(safeIdx)}
                  onToggleSide={() => onToggleMessageSide(safeIdx)}
                  onDelete={() => onDeleteMessage(safeIdx)}
                  position={safeIdx === 0 ? 'bottom' : 'top'}
                  isSelected={isSelectedBubble}
                  theme={isDark ? 'dark' : 'light'}
                  platform="tiktok"
                />
                {msg.videoThumbnail ? (
                  <img
                    src={msg.videoThumbnail}
                    alt="TikTok Video"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-neutral-900 flex flex-col items-center justify-center text-neutral-500 space-y-1">
                    <Video className="w-8 h-8 opacity-40" />
                    <span className="text-[11px] font-medium opacity-60">TikTok Video</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />
                {msg.videoCaption && (
                  <div className="absolute top-3 inset-x-3 text-center text-white text-[11.5px] font-medium drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)] z-10 line-clamp-2">
                    {renderIosEmojis(msg.videoCaption)}
                  </div>
                )}
                <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center">
                    <Play className="w-8 h-8 fill-white text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)] ml-1" />
                  </div>
                </div>
                <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center space-x-1.5 z-10">
                  <div className="w-4 h-4 rounded-full overflow-hidden bg-neutral-700 ring-1 ring-white/60 shrink-0 flex items-center justify-center">
                    {msg.videoCreatorAvatar ? (
                      <img
                        src={msg.videoCreatorAvatar}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <User className="w-2.5 h-2.5 text-white/70" />
                    )}
                  </div>
                  <span className="text-[12px] font-bold text-white tracking-tight drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)] truncate">
                    {msg.videoCreatorUsername || 'username'}
                  </span>
                </div>
              </div>

              <div
                className={`w-8 h-8 rounded-full shadow-md flex items-center justify-center self-center shrink-0 cursor-pointer hover:scale-105 transition-transform ${
                  isDark ? 'bg-neutral-800' : 'bg-white border border-neutral-100'
                }`}
              >
                <TikTokShareArrow isDark={isDark} />
              </div>
            </div>
            {renderReaction()}
            {renderStatusIndicator()}
          </div>
        </div>
      </>
    );
  }

  // 4. DIRECT VIDEO MESSAGE
  if (msg.type === 'video_message') {
    const boxWidth = Math.max(140, Math.min(250, msg.mediaWidth || 205));
    const isPlayingInline = activeVideoModalId === (msg.id || String(safeIdx));
    return (
      <>
        {renderOptionalTimeHeader()}
        <div style={{ marginTop: `${marginTopVal}px` }} className="flex flex-col w-full">
          {renderSenderNameHeader()}
          <div
            {...sharedDragProps}
            className={`flex items-end space-x-2 w-full transition-all ${
              isMe ? 'justify-end' : 'justify-start'
            } ${dragControls.getDropIndicatorClass(safeIdx)}`}
          >
            {renderIncomingAvatar()}
            <div
              {...getBubbleMenuTriggerProps(msg.id || String(safeIdx), safeIdx)}
              className={`flex flex-col cursor-pointer ${isMe ? 'items-end' : 'items-start'}`}
            >
              <div
                style={{ width: `${boxWidth}px` }}
                className="relative group rounded-[18px] overflow-hidden shadow-sm border border-black/10 bg-neutral-900"
              >
                <ChatBubbleShiftControls
                  isOutgoing={isMe}
                  canMoveUp={safeIdx > 0}
                  canMoveDown={safeIdx < messages.length - 1}
                  onMoveUp={() => onMoveMessageUp(safeIdx)}
                  onMoveDown={() => onMoveMessageDown(safeIdx)}
                  onToggleSide={() => onToggleMessageSide(safeIdx)}
                  onDelete={() => onDeleteMessage(safeIdx)}
                  position={safeIdx === 0 ? 'bottom' : 'top'}
                  isSelected={isSelectedBubble}
                  theme={isDark ? 'dark' : 'light'}
                  platform="tiktok"
                />
                <div className="relative aspect-[3/4] w-full bg-neutral-900">
                  {isPlayingInline && msg.videoUrl ? (
                    <div data-html2canvas-ignore="true" className="w-full h-full">
                      <video
                        src={msg.videoUrl}
                        controls
                        autoPlay
                        playsInline
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : msg.mediaUrl || msg.videoThumbnail ? (
                    <img
                      src={msg.mediaUrl || msg.videoThumbnail}
                      alt="Video Message"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-neutral-400 space-y-1">
                      <Video className="w-7 h-7 opacity-50" />
                      <span className="text-[11px]">Video</span>
                    </div>
                  )}

                  {!isPlayingInline && (
                    <button
                      type="button"
                      onClick={() => {
                        if (msg.videoUrl && !isPip) {
                          setActiveVideoModalId(msg.id || String(safeIdx));
                        }
                      }}
                      className="absolute inset-0 flex items-center justify-center bg-black/15 cursor-pointer"
                      title={isId ? 'Putar video' : 'Play video'}
                    >
                      <span className="w-11 h-11 rounded-full bg-black/55 backdrop-blur-xs flex items-center justify-center text-white border border-white/25">
                        <Play className="w-5 h-5 fill-white ml-0.5" />
                      </span>
                    </button>
                  )}

                  <span className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded-md bg-black/65 text-white text-[10.5px] font-semibold tabular-nums">
                    {msg.videoDuration || '0:14'}
                  </span>
                </div>
                {msg.caption && (
                  <div
                    style={{
                      background: isMe ? outgoingBg : incomingBg,
                      color: isMe ? outgoingText : incomingText,
                    }}
                    className="px-3 py-2 text-[13px] leading-snug break-words"
                  >
                    {renderChatFormattedTextWithAppleEmojis(msg.caption)}
                  </div>
                )}
              </div>
              {renderReaction()}
              {renderStatusIndicator()}
            </div>
          </div>
        </div>
      </>
    );
  }

  // 5. VOICE MESSAGE
  if (msg.type === 'voice') {
    const bars =
      Array.isArray(msg.voiceBars) && msg.voiceBars.length > 0
        ? msg.voiceBars
        : DEFAULT_VOICE_BARS;
    const voiceId = msg.id || `voice-${safeIdx}`;
    const isPlaying = playingVoiceId === voiceId;
    const playedRatio = isPlaying ? voiceProgress : 0;

    return (
      <>
        {renderOptionalTimeHeader()}
        <div style={{ marginTop: `${marginTopVal}px` }} className="flex flex-col w-full">
          {renderSenderNameHeader()}
          <div
            {...sharedDragProps}
            className={`flex items-end space-x-2 w-full transition-all ${
              isMe ? 'justify-end' : 'justify-start'
            } ${dragControls.getDropIndicatorClass(safeIdx)}`}
          >
            {renderIncomingAvatar()}
            <div
              {...getBubbleMenuTriggerProps(msg.id || String(safeIdx), safeIdx)}
              className={`flex flex-col cursor-pointer ${isMe ? 'items-end' : 'items-start'}`}
            >
              <div
                style={{
                  background: isMe ? outgoingBg : incomingBg,
                  color: isMe ? outgoingText : incomingText,
                  borderRadius: `${bubbleRoundness ?? 20}px`,
                }}
                className="relative group px-3 py-2.5 flex items-center gap-2.5 min-w-[205px] max-w-[250px] shadow-2xs"
              >
                <ChatBubbleShiftControls
                  isOutgoing={isMe}
                  canMoveUp={safeIdx > 0}
                  canMoveDown={safeIdx < messages.length - 1}
                  onMoveUp={() => onMoveMessageUp(safeIdx)}
                  onMoveDown={() => onMoveMessageDown(safeIdx)}
                  onToggleSide={() => onToggleMessageSide(safeIdx)}
                  onDelete={() => onDeleteMessage(safeIdx)}
                  position={safeIdx === 0 ? 'bottom' : 'top'}
                  isSelected={isSelectedBubble}
                  theme={isDark ? 'dark' : 'light'}
                  platform="tiktok"
                />

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (isPip) return;
                    if (isPlaying) {
                      setPlayingVoiceId(null);
                    } else {
                      setVoiceProgress(0);
                      setPlayingVoiceId(voiceId);
                    }
                  }}
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 cursor-pointer transition-transform active:scale-95 ${
                    isMe
                      ? 'bg-white/20 text-white hover:bg-white/30'
                      : isDark
                      ? 'bg-white/15 text-white hover:bg-white/25'
                      : 'bg-black/10 text-[#161823] hover:bg-black/15'
                  }`}
                  title={isPlaying ? (isId ? 'Jeda' : 'Pause') : isId ? 'Putar' : 'Play'}
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4 fill-current" />
                  ) : (
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                  )}
                </button>

                <div className="flex-1 flex items-center gap-[2.5px] h-6">
                  {bars.slice(0, 20).map((heightRatio, bIdx) => {
                    const barProgress = bIdx / 20;
                    const isLit = isPlaying && barProgress <= playedRatio;
                    return (
                      <span
                        key={bIdx}
                        style={{
                          height: `${Math.max(22, Math.round(heightRatio * 100))}%`,
                        }}
                        className={`w-[2.5px] rounded-full transition-opacity ${
                          isLit
                            ? 'opacity-100'
                            : isMe
                            ? 'bg-current opacity-55'
                            : 'bg-current opacity-40'
                        }`}
                      />
                    );
                  })}
                </div>

                <span className="text-[11.5px] font-semibold tabular-nums shrink-0 opacity-90">
                  {msg.voiceDuration || '0:12'}
                </span>
              </div>
              {renderReaction()}
              {renderStatusIndicator()}
            </div>
          </div>
        </div>
      </>
    );
  }

  // 6. SHARED TIKTOK PROFILE
  if (msg.type === 'profile') {
    return (
      <>
        {renderOptionalTimeHeader()}
        <div style={{ marginTop: `${marginTopVal}px` }} className="flex flex-col w-full">
          {renderSenderNameHeader()}
          <div
            {...sharedDragProps}
            className={`flex items-end space-x-2 w-full transition-all ${
              isMe ? 'justify-end' : 'justify-start'
            } ${dragControls.getDropIndicatorClass(safeIdx)}`}
          >
            {renderIncomingAvatar()}
            <div className="flex flex-col items-start">
              <div
                {...getBubbleMenuTriggerProps(msg.id || String(safeIdx), safeIdx)}
                className={`relative group rounded-[22px] p-3.5 shadow-md max-w-[260px] w-full shrink-0 border cursor-pointer ${
                  isDark
                    ? 'bg-[#1B1B1F] border-neutral-800 text-white'
                    : 'bg-white border-neutral-200/90 text-neutral-900'
                }`}
              >
                <ChatBubbleShiftControls
                  isOutgoing={isMe}
                  canMoveUp={safeIdx > 0}
                  canMoveDown={safeIdx < messages.length - 1}
                  onMoveUp={() => onMoveMessageUp(safeIdx)}
                  onMoveDown={() => onMoveMessageDown(safeIdx)}
                  onToggleSide={() => onToggleMessageSide(safeIdx)}
                  onDelete={() => onDeleteMessage(safeIdx)}
                  position={safeIdx === 0 ? 'bottom' : 'top'}
                  isSelected={isSelectedBubble}
                  theme={isDark ? 'dark' : 'light'}
                  platform="tiktok"
                />
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2.5 min-w-0 flex-1">
                    <div
                      className={`w-10 h-10 rounded-full overflow-hidden flex items-center justify-center shrink-0 ring-1 ${
                        isDark
                          ? 'bg-neutral-800 text-neutral-400 ring-white/10'
                          : 'bg-neutral-200 text-neutral-500 ring-black/5'
                      }`}
                    >
                      {msg.profileAvatar ? (
                        <img
                          src={msg.profileAvatar}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <User className="w-5 h-5 opacity-70" />
                      )}
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="text-[14px] font-bold leading-tight truncate">
                        {msg.profileName || 'username'}
                      </span>
                      <span className={`text-[11.5px] leading-tight truncate ${mutedText}`}>
                        {msg.profileHandle || '@username'}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="text-[#FE2C55] font-bold text-xs flex items-center space-x-0.5 ml-2 shrink-0 hover:opacity-80 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5 stroke-[3]" />
                    <span>{isId ? 'Ikuti' : 'Follow'}</span>
                  </button>
                </div>
                <div
                  className={`grid grid-cols-3 gap-1 rounded-xl overflow-hidden h-20 ${
                    isDark ? 'bg-neutral-800/80' : 'bg-neutral-100'
                  }`}
                >
                  {[0, 1, 2].map((pIdx) => {
                    const imgUrl = (msg.profileGridImages || [])[pIdx];
                    return (
                      <div
                        key={pIdx}
                        className={`w-full h-full overflow-hidden flex items-center justify-center ${
                          isDark ? 'bg-neutral-800' : 'bg-neutral-200'
                        }`}
                      >
                        {imgUrl ? (
                          <img src={imgUrl} alt="" className="w-full h-full object-cover" />
                        ) : (
                          <div
                            className={`w-full h-full ${
                              isDark ? 'bg-neutral-800' : 'bg-neutral-200'
                            }`}
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
              {renderReaction()}
            </div>
            <div
              className={`w-8 h-8 rounded-full shadow-md flex items-center justify-center self-center shrink-0 cursor-pointer hover:scale-105 transition-transform ${
                isDark ? 'bg-neutral-800' : 'bg-white border border-neutral-100'
              }`}
            >
              <TikTokShareArrow isDark={isDark} />
            </div>
          </div>
        </div>
      </>
    );
  }

  // 7. STICKER / GIF
  if (msg.type === 'sticker' || msg.type === 'gif') {
    const stickerSize = Math.max(100, Math.min(220, msg.mediaWidth || 148));
    const isGif = msg.type === 'gif';
    return (
      <>
        {renderOptionalTimeHeader()}
        <div style={{ marginTop: `${marginTopVal}px` }} className="flex flex-col w-full">
          {renderSenderNameHeader()}
          <div
            {...sharedDragProps}
            className={`flex items-end space-x-2 relative w-full transition-all ${
              isMe ? 'justify-end' : 'justify-start'
            } ${dragControls.getDropIndicatorClass(safeIdx)}`}
          >
            {renderIncomingAvatar()}
            <div
              {...getBubbleMenuTriggerProps(msg.id || String(safeIdx), safeIdx)}
              className={`flex flex-col cursor-pointer ${isMe ? 'items-end' : 'items-start'}`}
            >
              <div
                style={{ width: `${stickerSize}px`, height: `${stickerSize}px` }}
                className="relative group rounded-[20px] overflow-hidden bg-transparent"
              >
                <ChatBubbleShiftControls
                  isOutgoing={isMe}
                  canMoveUp={safeIdx > 0}
                  canMoveDown={safeIdx < messages.length - 1}
                  onMoveUp={() => onMoveMessageUp(safeIdx)}
                  onMoveDown={() => onMoveMessageDown(safeIdx)}
                  onToggleSide={() => onToggleMessageSide(safeIdx)}
                  onDelete={() => onDeleteMessage(safeIdx)}
                  position={safeIdx === 0 ? 'bottom' : 'top'}
                  isSelected={isSelectedBubble}
                  theme={isDark ? 'dark' : 'light'}
                  platform="tiktok"
                />
                {msg.mediaUrl ? (
                  <img
                    src={msg.mediaUrl}
                    alt={isGif ? 'GIF' : 'Sticker'}
                    className="w-full h-full object-cover rounded-[18px]"
                  />
                ) : msg.text ? (
                  <div
                    className={`w-full h-full rounded-[20px] flex flex-col items-center justify-center p-3 text-center border ${
                      isDark
                        ? 'bg-[#1D1D22] border-neutral-800 text-white'
                        : 'bg-[#F5F5F7] border-neutral-200 text-[#161823]'
                    }`}
                  >
                    <div className="text-4xl leading-none mb-1.5">
                      {renderFormattedTextWithAppleEmojis(msg.text)}
                    </div>
                    {msg.caption && (
                      <span className="text-[11px] font-extrabold tracking-wide uppercase">
                        {msg.caption}
                      </span>
                    )}
                  </div>
                ) : (
                  <div
                    className={`w-full h-full rounded-[20px] flex flex-col items-center justify-center space-y-1 ${
                      isDark ? 'bg-neutral-800 text-neutral-400' : 'bg-neutral-100 text-neutral-500'
                    }`}
                  >
                    <Smile className="w-7 h-7 opacity-60" />
                    <span className="text-[11px] font-medium">
                      {isGif ? 'GIF' : isId ? 'Stiker' : 'Sticker'}
                    </span>
                  </div>
                )}
                {msg.mediaUrl && msg.text && (
                  <div className="absolute bottom-1.5 inset-x-1.5 text-center font-black text-white text-sm tracking-wider drop-shadow-[0_2px_4px_rgba(0,0,0,1)] uppercase">
                    {msg.text}
                  </div>
                )}
                {isGif && (
                  <span className="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-black/65 text-white text-[9.5px] font-extrabold tracking-wider">
                    GIF
                  </span>
                )}
              </div>
              {renderReaction()}
              {renderStatusIndicator()}
            </div>
          </div>
        </div>
      </>
    );
  }

  // 8. PHOTO MESSAGE
  if (msg.type === 'image') {
    const imgWidth = Math.max(100, Math.min(280, msg.mediaWidth || imageSize || 200));
    return (
      <>
        {renderOptionalTimeHeader()}
        <div style={{ marginTop: `${marginTopVal}px` }} className="flex flex-col w-full">
          {renderSenderNameHeader()}
          <div
            {...sharedDragProps}
            className={`flex items-end space-x-2 w-full transition-all ${
              isMe ? 'justify-end' : 'justify-start'
            } ${dragControls.getDropIndicatorClass(safeIdx)}`}
          >
            {renderIncomingAvatar()}
            <div
              {...getBubbleMenuTriggerProps(msg.id || String(safeIdx), safeIdx)}
              style={{ maxWidth: `${bubbleMaxWidth}%` }}
              className={`flex flex-col cursor-pointer ${isMe ? 'items-end' : 'items-start'}`}
            >
              <div
                style={{ width: `${imgWidth}px`, maxWidth: '100%' }}
                className="relative group rounded-[18px] overflow-hidden shadow-xs border border-black/10 bg-neutral-100"
              >
                <ChatBubbleShiftControls
                  isOutgoing={isMe}
                  canMoveUp={safeIdx > 0}
                  canMoveDown={safeIdx < messages.length - 1}
                  onMoveUp={() => onMoveMessageUp(safeIdx)}
                  onMoveDown={() => onMoveMessageDown(safeIdx)}
                  onToggleSide={() => onToggleMessageSide(safeIdx)}
                  onDelete={() => onDeleteMessage(safeIdx)}
                  position={safeIdx === 0 ? 'bottom' : 'top'}
                  isSelected={isSelectedBubble}
                  theme={isDark ? 'dark' : 'light'}
                  platform="tiktok"
                />
                {msg.mediaUrl ? (
                  <img
                    src={msg.mediaUrl}
                    alt="Photo message"
                    style={{ maxHeight: `${Math.round(imgWidth * 1.4)}px` }}
                    className="w-full h-auto object-cover"
                  />
                ) : (
                  <div className="w-full h-36 bg-neutral-800 flex flex-col items-center justify-center text-neutral-400 space-y-1">
                    <ImageIcon className="w-6 h-6 opacity-50" />
                    <span className="text-[11px]">{isId ? 'Foto' : 'Photo'}</span>
                  </div>
                )}
                {msg.caption && (
                  <div
                    style={{
                      background: isMe ? outgoingBg : incomingBg,
                      color: isMe ? outgoingText : incomingText,
                      fontSize: `${Math.max(11, messageTextSize - 1.5)}px`,
                    }}
                    className="px-3 py-2 leading-snug break-words"
                  >
                    {renderChatFormattedTextWithAppleEmojis(msg.caption)}
                  </div>
                )}
              </div>
              {renderReaction()}
              {renderStatusIndicator()}
            </div>
          </div>
        </div>
      </>
    );
  }

  // 8B. RICH ATTACHMENT TYPES
  if (
    msg.type === 'typing' ||
    msg.type === 'location' ||
    msg.type === 'view_once' ||
    msg.type === 'document' ||
    msg.type === 'call' ||
    msg.type === 'video_call' ||
    msg.type === 'missed_call' ||
    msg.type === 'missed_video_call' ||
    msg.type === 'deleted'
  ) {
    return (
      <>
        {renderOptionalTimeHeader()}
        <div style={{ marginTop: `${marginTopVal}px` }} className="flex flex-col w-full">
          {renderSenderNameHeader()}
          <div
            {...sharedDragProps}
            className={`flex items-end space-x-2 w-full transition-all ${
              isMe ? 'justify-end' : 'justify-start'
            } ${dragControls.getDropIndicatorClass(safeIdx)}`}
          >
            {renderIncomingAvatar()}
            <div
              {...getBubbleMenuTriggerProps(msg.id || String(safeIdx), safeIdx)}
              style={{ maxWidth: `${bubbleMaxWidth}%` }}
              className={`relative group flex flex-col cursor-pointer ${
                isMe ? 'items-end' : 'items-start'
              }`}
            >
              <ChatBubbleShiftControls
                isOutgoing={isMe}
                canMoveUp={safeIdx > 0}
                canMoveDown={safeIdx < messages.length - 1}
                onMoveUp={() => onMoveMessageUp(safeIdx)}
                onMoveDown={() => onMoveMessageDown(safeIdx)}
                onToggleSide={() => onToggleMessageSide(safeIdx)}
                onDelete={() => onDeleteMessage(safeIdx)}
                position={safeIdx === 0 ? 'bottom' : 'top'}
                isSelected={isSelectedBubble}
                theme={isDark ? 'dark' : 'light'}
                platform="tiktok"
              />
              {msg.type === 'typing' ? (
                <ChatTypingBubble bgColor={incomingBg} dotColor={incomingText} isDark={isDark} />
              ) : msg.type === 'location' ? (
                <ChatLocationCard
                  locationName={msg.locationName}
                  locationAddress={msg.locationAddress}
                  locationType={msg.locationType}
                  locationUntil={msg.locationUntil}
                  locationAvatar={
                    msg.locationAvatar || (!isMe ? chatPartnerAvatar : undefined)
                  }
                  sharerName={
                    isMe
                      ? isId
                        ? 'Anda'
                        : 'You'
                      : chatPartnerName || chatPartnerUsername || (isId ? 'Pengguna' : 'User')
                  }
                  bgColor={isMe ? outgoingBg : incomingBg}
                  textColor={isMe ? outgoingText : incomingText}
                  isOutgoing={isMe}
                  isDark={isDark}
                />
              ) : msg.type === 'view_once' ? (
                <ChatViewOnceCard
                  label={
                    msg.text ||
                    (msg.viewOnceOpened
                      ? isId
                        ? 'Dibuka'
                        : 'Opened'
                      : isId
                      ? 'Foto'
                      : 'Photo')
                  }
                  opened={Boolean(msg.viewOnceOpened)}
                  bgColor={isMe ? outgoingBg : incomingBg}
                  textColor={isMe ? outgoingText : incomingText}
                  isDark={isDark}
                />
              ) : msg.type === 'document' ? (
                <ChatDocumentCard
                  fileName={msg.fileName}
                  fileSize={msg.fileSize}
                  fileExtension={msg.fileExtension}
                  caption={msg.text}
                  bgColor={isMe ? outgoingBg : incomingBg}
                  textColor={isMe ? outgoingText : incomingText}
                  isDark={isDark}
                />
              ) : msg.type === 'deleted' ? (
                <div
                  style={{
                    background: isMe ? outgoingBg : incomingBg,
                    color: isMe ? outgoingText : incomingText,
                    borderRadius: `${bubbleRoundness ?? 20}px`,
                    fontSize: `${Math.max(11, messageTextSize - 1.5)}px`,
                  }}
                  className="px-3.5 py-2 italic opacity-75 flex items-center gap-1.5"
                >
                  <Ban className="w-3.5 h-3.5 shrink-0 opacity-75" />
                  <span>
                    {msg.text || (isId ? 'Pesan ini telah ditarik' : 'This message was unsent')}
                  </span>
                </div>
              ) : (
                <ChatCallCard
                  kind={msg.type}
                  label={msg.text}
                  bgColor={isMe ? outgoingBg : incomingBg}
                  textColor={isMe ? outgoingText : incomingText}
                  isDark={isDark}
                />
              )}
              {renderReaction()}
              {renderStatusIndicator()}
            </div>
          </div>
        </div>
      </>
    );
  }

  // 9. TEXT MESSAGE BUBBLE
  return (
    <>
      {renderOptionalTimeHeader()}
      <div style={{ marginTop: `${marginTopVal}px` }} className="flex flex-col w-full">
        {renderSenderNameHeader()}
        <div
          {...sharedDragProps}
          className={`flex items-end space-x-2 w-full transition-all ${
            isMe ? 'justify-end' : 'justify-start'
          } ${dragControls.getDropIndicatorClass(safeIdx)}`}
        >
          {renderIncomingAvatar()}

          <div
            {...getBubbleMenuTriggerProps(msg.id || String(safeIdx), safeIdx)}
            style={{ maxWidth: `${bubbleMaxWidth}%` }}
            className={`relative group flex flex-col cursor-pointer ${
              isMe ? 'items-end' : 'items-start'
            }`}
          >
            <ChatBubbleShiftControls
              isOutgoing={isMe}
              canMoveUp={safeIdx > 0}
              canMoveDown={safeIdx < messages.length - 1}
              onMoveUp={() => onMoveMessageUp(safeIdx)}
              onMoveDown={() => onMoveMessageDown(safeIdx)}
              onToggleSide={() => onToggleMessageSide(safeIdx)}
              onEdit={() => onStartEditing(msg.id || String(safeIdx), msg.text || '')}
              onDelete={() => onDeleteMessage(safeIdx)}
              position={safeIdx === 0 ? 'bottom' : 'top'}
              isSelected={isSelectedBubble}
              theme={isDark ? 'dark' : 'light'}
              platform="tiktok"
            />

            {msg.isReply && (
              <div
                className={`mb-1 flex flex-col ${
                  isMe ? 'items-end' : 'items-start'
                } max-w-full`}
              >
                <span
                  style={{
                    color: msg.replySenderColor
                      ? normalizeColor(msg.replySenderColor)
                      : customSecTextColor,
                    fontSize: scaleFont(11),
                  }}
                  className={`font-medium leading-tight mb-1 px-1 select-none ${
                    !msg.replySenderColor && !customSecTextColor ? mutedText : ''
                  }`}
                >
                  {msg.replySender
                    ? msg.replySender.toLowerCase().includes('repli') ||
                      msg.replySender.toLowerCase().includes('membalas')
                      ? msg.replySender
                      : isMe
                      ? isId
                        ? `Anda membalas ${msg.replySender}`
                        : `You replied to ${msg.replySender}`
                      : isId
                      ? `${msg.replySender} membalas`
                      : `${msg.replySender} replied`
                    : isMe
                    ? isId
                      ? 'Anda membalas'
                      : 'You replied'
                    : isId
                    ? 'Membalas Anda'
                    : 'Replied to you'}
                </span>
                <div
                  className={`flex items-center gap-1.5 max-w-full ${
                    isMe ? 'flex-row' : 'flex-row-reverse'
                  }`}
                >
                  <div
                    className={`border px-3 py-1.5 rounded-[16px] leading-snug w-fit max-w-full break-words select-none ${
                      isDark
                        ? 'bg-[#1D1D22] border-neutral-800 text-neutral-300'
                        : 'bg-neutral-50 border-neutral-200 text-neutral-700'
                    }`}
                    style={{ fontSize: scaleFont(12.5) }}
                  >
                    {msg.replyText || (isId ? 'Pesan' : 'Message')}
                  </div>
                  <div
                    style={{
                      backgroundColor: msg.replyBarColor
                        ? normalizeColor(msg.replyBarColor)
                        : undefined,
                    }}
                    className={`w-[3px] h-[20px] rounded-full shrink-0 ${
                      !msg.replyBarColor ? (isDark ? 'bg-neutral-600' : 'bg-neutral-300') : ''
                    }`}
                  />
                </div>
              </div>
            )}

            <div
              style={{
                background: isMe ? outgoingBg : incomingBg,
                color: isMe ? outgoingText : incomingText,
                borderRadius: `${bubbleRoundness ?? 20}px`,
              }}
              className="px-3.5 py-2 max-w-full break-words shadow-2xs"
            >
              {editingId === (msg.id || String(safeIdx)) ? (
                <textarea
                  autoFocus
                  rows={2}
                  value={editingText}
                  onChange={(e) => setEditingText(e.target.value)}
                  onBlur={() => onSaveEditing(msg.id || String(safeIdx), editingText)}
                  onClick={(e) => e.stopPropagation()}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      onSaveEditing(msg.id || String(safeIdx), editingText);
                    } else if (e.key === 'Escape') {
                      e.preventDefault();
                      setEditingId(null);
                    }
                  }}
                  placeholder={isId ? 'Kirim pesan' : 'Send a message'}
                  style={{ fontSize: scaleFont(messageTextSize) }}
                  className="w-full bg-transparent border-b border-dashed border-white/60 focus:outline-none p-0 resize-none text-current min-w-[90px]"
                />
              ) : (
                <span
                  onClick={(e) => {
                    if (!canEdit || isPip || editingId !== null || menuIsOpen) return;
                    e.stopPropagation();
                    dragControls.setActiveBubbleIndex(safeIdx);
                    clearSingleClickTimer();
                    const targetId = msg.id || String(safeIdx);
                    const currentTxt = msg.text || '';
                    singleClickTimerRef.current = window.setTimeout(() => {
                      singleClickTimerRef.current = null;
                      onStartEditing(targetId, currentTxt);
                    }, 220);
                  }}
                  style={{ fontSize: scaleFont(messageTextSize) }}
                  className="font-normal leading-[1.42] whitespace-pre-wrap break-words cursor-pointer hover:opacity-90 transition-opacity block"
                  title={
                    isId
                      ? 'Klik teks untuk edit • Klik 2x untuk menu'
                      : 'Click text to edit • Double-click for menu'
                  }
                >
                  {msg.text && msg.text.trim() !== '' ? (
                    renderChatFormattedTextWithAppleEmojis(msg.text)
                  ) : (
                    <span className="opacity-70 select-none">
                      {isId ? 'Kirim pesan' : 'Send a message'}
                    </span>
                  )}
                </span>
              )}
            </div>

            {renderReaction()}
            {renderStatusIndicator()}
          </div>
        </div>
      </div>
    </>
  );
};

