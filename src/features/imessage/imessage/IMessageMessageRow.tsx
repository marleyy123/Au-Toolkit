import React from 'react';
import { Ban, ChevronRight, Layers, LayoutGrid, Rows3 } from 'lucide-react';
import { IMessageChatData, IMessageItem, IMessagePhotoLayout, IMessageTapback } from '../../../types';
import { getAppleEmojiImageUrl, renderChatFormattedTextWithAppleEmojis } from '../../../utils/emojiUtils';
import { ChatBubbleShiftControls } from '../../../components/ChatBubbleShiftControls';
import {
  ChatCallCard,
  ChatDocumentCard,
  ChatGifVideoCard,
  ChatLocationCard,
  ChatSimpleVoiceCard,
  ChatTypingBubble,
  ChatViewOnceCard,
} from '../../../components/ChatRichAttachments';
import { stopCanvasDrag, triggerImageFilePicker } from '../../../components/InlinePreviewControls';
import { IMessageBubbleTail, IMessagePhotoGallery, IMessageTapbackBadge } from './IMessagePreviewHelpers';

interface IMessageMessageRowProps {
  msg: IMessageItem;
  idx: number;
  messages: IMessageItem[];
  data: IMessageChatData;
  isDark: boolean;
  isId: boolean;
  isLiquidGlass: boolean;
  isGlassBubble: boolean;
  currentAccent: string;
  senderBubbleColor: string;
  receiverBubbleColor: string;
  senderTextColor: string;
  receiverTextColor: string;
  clampedTextSize: number;
  clampedDiffGap: number;
  clampedSameGap: number;
  clampedRoundness: number;
  clampedTightCorner: number;
  imageSize: number;
  bubbleMaxWidth?: number;
  editingId: string | null;
  editingText: string;
  setEditingId: React.Dispatch<React.SetStateAction<string | null>>;
  setEditingText: React.Dispatch<React.SetStateAction<string>>;
  handleStartEdit: (msg: IMessageItem) => void;
  handleSaveEdit: (msgId: string) => void;
  clearSingleClickTimer: () => void;
  singleClickTimerRef: React.MutableRefObject<number | null>;
  menuOpen: boolean;
  onOpenBubbleMenu: (msgId: string, msgIndex: number, targetEl: HTMLElement) => void;
  getBubbleMenuTriggerProps: (msgId: string, msgIndex: number) => Record<string, unknown>;
  dragControls: {
    activeBubbleIndex: number | null;
    setActiveBubbleIndex: (idx: number | null) => void;
    handleDragStart: (idx: number, e: React.DragEvent<HTMLDivElement>) => void;
    handleDragOver: (idx: number, e: React.DragEvent<HTMLDivElement>) => void;
    handleDrop: (idx: number, e: React.DragEvent<HTMLDivElement>) => void;
    handleDragEnd: () => void;
    handleTouchStart: (idx: number, e: React.TouchEvent<HTMLDivElement>) => void;
    handleTouchMove: (idx: number, e: React.TouchEvent<HTMLDivElement>) => void;
    handleTouchEnd: () => void;
    getTouchSlideStyle: (idx: number) => React.CSSProperties;
    getDropIndicatorClass: (idx: number) => string;
  };
  onMoveMessageUp: (index: number) => void;
  onMoveMessageDown: (index: number) => void;
  onToggleMessageSide: (index: number) => void;
  onDeleteMessage: (index: number) => void;
  onChangePhotoLayout: (index: number, layout: IMessagePhotoLayout) => void;
  onAdjustMessageImageSize: (index: number, delta: number) => void;
  isLastOutgoing?: boolean;
  onChange?: (updated: IMessageChatData) => void;
}

export const IMessageMessageRow: React.FC<IMessageMessageRowProps> = ({
  msg,
  idx,
  messages,
  data,
  isDark,
  isId,
  isLiquidGlass,
  isGlassBubble,
  currentAccent,
  senderBubbleColor,
  receiverBubbleColor,
  senderTextColor,
  receiverTextColor,
  clampedTextSize,
  clampedDiffGap,
  clampedSameGap,
  clampedRoundness,
  clampedTightCorner,
  imageSize,
  bubbleMaxWidth,
  editingId,
  editingText,
  setEditingId,
  setEditingText,
  handleStartEdit,
  handleSaveEdit,
  clearSingleClickTimer,
  singleClickTimerRef,
  menuOpen,
  onOpenBubbleMenu,
  getBubbleMenuTriggerProps,
  dragControls,
  onMoveMessageUp,
  onMoveMessageDown,
  onToggleMessageSide,
  onDeleteMessage,
  onChangePhotoLayout,
  onAdjustMessageImageSize,
  isLastOutgoing = false,
  onChange,
}) => {
  const { chatType = 'direct', contactName = '', contactAvatar = '' } = data;
  const isMe = msg.sender === 'me';
  const prevMsg = messages[idx - 1];
  const nextMsg = messages[idx + 1];

  const hasDateAbove = Boolean(
    msg.type !== 'date' &&
      (msg.showDateHeader || (msg.dateText && msg.dateText.trim() !== ''))
  );
  const nextHasDate = Boolean(
    nextMsg &&
      (nextMsg.type === 'date' ||
        nextMsg.showDateHeader ||
        (nextMsg.dateText && nextMsg.dateText.trim() !== ''))
  );

  const isSameGroupSender = (a?: IMessageItem, b?: IMessageItem) => {
    if (!a || !b) return false;
    if (a.sender !== b.sender) return false;
    if (a.sender === 'me' || chatType !== 'group') return true;
    const aKey = (a.senderName || '').trim().toLowerCase() || '__default__';
    const bKey = (b.senderName || '').trim().toLowerCase() || '__default__';
    return aKey === bKey;
  };

  const isFirstInCluster =
    !prevMsg || !isSameGroupSender(prevMsg, msg) || prevMsg.type === 'date' || hasDateAbove;
  const isLastInCluster =
    !nextMsg || !isSameGroupSender(msg, nextMsg) || nextMsg.type === 'date' || nextHasDate;

  if (msg.type === 'date') {
    const displayDate = msg.dateText || msg.text || (isId ? 'Hari ini 11.24' : 'Today 11:24 AM');
    return (
      <div
        data-chat-msg-idx={idx}
        onClick={(e) => {
          e.stopPropagation();
        }}
        onDoubleClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          clearSingleClickTimer();
          onOpenBubbleMenu(msg.id || String(idx), idx, e.currentTarget);
        }}
        className="w-full flex justify-center my-2 cursor-pointer"
      >
        {editingId === msg.id ? (
          <input
            data-html2canvas-ignore="true"
            data-export-ignore="true"
            type="text"
            autoFocus
            value={editingText}
            onChange={(e) => setEditingText(e.target.value)}
            onBlur={() => handleSaveEdit(msg.id)}
            onPointerDown={stopCanvasDrag}
            onMouseDown={stopCanvasDrag}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => {
              e.stopPropagation();
              if (e.key === 'Enter') handleSaveEdit(msg.id);
              else if (e.key === 'Escape') setEditingId(null);
            }}
            className="no-drag text-[11px] font-normal text-center bg-black/70 text-white border border-purple-500 rounded px-2 py-0.5 outline-none"
          />
        ) : (
          <span
            onPointerDown={onChange ? stopCanvasDrag : undefined}
            onMouseDown={onChange ? stopCanvasDrag : undefined}
            onClick={(e) => {
              if (!onChange) return;
              e.stopPropagation();
              clearSingleClickTimer();
              singleClickTimerRef.current = window.setTimeout(() => {
                singleClickTimerRef.current = null;
                handleStartEdit({ ...msg, text: displayDate, dateText: displayDate });
              }, 220);
            }}
            title={isId ? 'Klik untuk edit jam • Klik 2x untuk opsi' : 'Click to edit timestamp • Double click for options'}
            className={`text-[11px] font-medium tracking-tight text-center whitespace-pre-line ${
              onChange ? 'no-drag cursor-text hover:underline' : ''
            } ${isDark ? 'text-white/55' : 'text-[#8E8E93]'}`}
          >
            {displayDate}
          </span>
        )}
      </div>
    );
  }

  const imgs = (msg.images || []).filter((u) => u && u.trim() !== '');
  const hasImages = imgs.length > 0;
  const hasText = Boolean(msg.text && msg.text.trim() !== '');
  const hasReplies = Boolean(msg.repliesText && msg.repliesText.trim() !== '');
  const showTail = isLastInCluster && msg.hasTail !== false && (hasText || !hasImages);
  const msgImageSize = Math.min(310, Math.max(80, Number(msg.imageSize ?? imageSize ?? 235)));
  const tailCornerRadius = Math.min(clampedRoundness, 13);

  let bubbleBorderRadius = `${clampedRoundness}px`;
  if (showTail) {
    bubbleBorderRadius = isMe
      ? `${clampedRoundness}px ${clampedRoundness}px ${tailCornerRadius}px ${clampedRoundness}px`
      : `${clampedRoundness}px ${clampedRoundness}px ${clampedRoundness}px ${tailCornerRadius}px`;
  } else if (!isLastInCluster && !isFirstInCluster) {
    bubbleBorderRadius = isMe
      ? `${clampedRoundness}px ${clampedTightCorner}px ${clampedTightCorner}px ${clampedRoundness}px`
      : `${clampedTightCorner}px ${clampedRoundness}px ${clampedRoundness}px ${clampedTightCorner}px`;
  } else if (!isLastInCluster && isFirstInCluster) {
    bubbleBorderRadius = isMe
      ? `${clampedRoundness}px ${clampedRoundness}px ${clampedTightCorner}px ${clampedRoundness}px`
      : `${clampedRoundness}px ${clampedRoundness}px ${clampedRoundness}px ${clampedTightCorner}px`;
  }

  const currentBg = isMe ? senderBubbleColor : receiverBubbleColor;
  const currentText = isMe ? senderTextColor : receiverTextColor;
  const useIncomingGlassRim = !isMe && isGlassBubble && !isLiquidGlass && isDark;
  const useOutgoingGlassRim = isMe && isGlassBubble && !isLiquidGlass;
  const hasGlassBorder = useIncomingGlassRim || useOutgoingGlassRim;

  const bubbleInlineStyle: React.CSSProperties = {
    backgroundColor: currentBg,
    color: currentText,
    fontSize: `${clampedTextSize}px`,
    lineHeight: 1.32,
    letterSpacing: '-0.2px',
    borderRadius: bubbleBorderRadius,
    ...(hasGlassBorder
      ? {
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          border: '1px solid rgba(255, 255, 255, 0.16)',
          boxShadow: '0 2px 10px rgba(0, 0, 0, 0.18)',
        }
      : {}),
  };

  const bottomGapPx = isLastInCluster ? clampedDiffGap : clampedSameGap;

  return (
    <div
      data-chat-msg-idx={idx}
      draggable={editingId === null}
      onDragStart={(e) => dragControls.handleDragStart(idx, e)}
      onDragOver={(e) => dragControls.handleDragOver(idx, e)}
      onDrop={(e) => dragControls.handleDrop(idx, e)}
      onDragEnd={dragControls.handleDragEnd}
      onTouchStart={(e) => dragControls.handleTouchStart(idx, e)}
      onTouchMove={(e) => dragControls.handleTouchMove(idx, e)}
      onTouchEnd={dragControls.handleTouchEnd}
      onClick={(e) => {
        e.stopPropagation();
      }}
      style={dragControls.getTouchSlideStyle(idx)}
      className={`w-full transition-all ${dragControls.getDropIndicatorClass(idx)}`}
    >
      {/* Optional Embedded Date Header Above Message */}
      {hasDateAbove && (
        <div className="w-full flex justify-center my-2">
          {editingId === `date-${msg.id}` ? (
            <input
              data-html2canvas-ignore="true"
              data-export-ignore="true"
              type="text"
              autoFocus
              value={editingText}
              onChange={(e) => setEditingText(e.target.value)}
              onBlur={() => handleSaveEdit(`date-${msg.id}`)}
              onPointerDown={stopCanvasDrag}
              onMouseDown={stopCanvasDrag}
              onClick={(e) => e.stopPropagation()}
              onKeyDown={(e) => {
                e.stopPropagation();
                if (e.key === 'Enter') handleSaveEdit(`date-${msg.id}`);
                else if (e.key === 'Escape') setEditingId(null);
              }}
              className="no-drag text-[11px] font-normal text-center bg-black/70 text-white border border-purple-500 rounded px-2 py-0.5 outline-none"
            />
          ) : (
            <span
              onPointerDown={onChange ? stopCanvasDrag : undefined}
              onMouseDown={onChange ? stopCanvasDrag : undefined}
              onClick={(e) => {
                if (!onChange) return;
                e.stopPropagation();
                setEditingId(`date-${msg.id}`);
                setEditingText(msg.dateText || (isId ? 'Hari ini 11.24' : 'Today 11:24 AM'));
              }}
              title={onChange ? (isId ? 'Klik untuk edit jam' : 'Click to edit timestamp') : undefined}
              className={`text-[11px] font-medium tracking-tight text-center whitespace-pre-line ${
                onChange ? 'no-drag cursor-text hover:underline' : ''
              } ${isDark ? 'text-white/55' : 'text-[#8E8E93]'}`}
            >
              {msg.dateText || (isId ? 'Hari ini 11.24' : 'Today 11:24 AM')}
            </span>
          )}
        </div>
      )}

      {/* Message Row Container */}
      <div
        {...(getBubbleMenuTriggerProps(msg.id || String(idx), idx) as React.HTMLAttributes<HTMLDivElement>)}
        className={`flex flex-col relative group cursor-pointer ${
          isMe ? 'items-end ml-auto' : 'items-start mr-auto'
        } ${
          (msg.tapback && msg.tapback !== 'none') ||
          (msg.reactionEmoji && msg.reactionEmoji.trim() !== '')
            ? 'mt-2.5'
            : ''
        }`}
        style={{
          marginBottom: `${bottomGapPx}px`,
          maxWidth: `${bubbleMaxWidth !== undefined ? bubbleMaxWidth : (hasImages ? 92 : 82)}%`,
        }}
      >
        <ChatBubbleShiftControls
          isOutgoing={isMe}
          canMoveUp={idx > 0}
          canMoveDown={idx < messages.length - 1}
          onMoveUp={() => onMoveMessageUp(idx)}
          onMoveDown={() => onMoveMessageDown(idx)}
          onToggleSide={() => onToggleMessageSide(idx)}
          onEdit={hasText || !hasImages ? () => handleStartEdit(msg) : undefined}
          onDelete={() => onDeleteMessage(idx)}
          position={idx === 0 && !hasDateAbove ? 'bottom' : 'top'}
          isSelected={dragControls.activeBubbleIndex === idx && !menuOpen && editingId !== msg.id}
          theme={isDark ? 'dark' : 'light'}
          language={isId ? 'id' : 'en'}
          platform="imessage"
          extraActions={
            hasImages ? (
              <div className="flex items-center gap-0.5 pl-0.5 ml-0.5 border-l border-white/20">
                {imgs.length >= 2 &&
                  ([
                    { id: 'grid', title: isId ? 'Foto Grid (Jadi Satu)' : 'Photo Grid (Unified)', Icon: LayoutGrid },
                    { id: 'stacked', title: isId ? 'Per Foto Satu per Satu' : 'One by One', Icon: Rows3 },
                    { id: 'overlapping', title: isId ? 'Foto Timpa-timpa' : 'Overlapping', Icon: Layers },
                  ] as const).map(({ id, title, Icon }) => {
                    const currentLayout = msg.photoLayout || 'grid';
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          onChangePhotoLayout(idx, id);
                        }}
                        title={title}
                        className={`w-6 h-6 rounded-full flex items-center justify-center transition-all border cursor-pointer ${
                          currentLayout === id
                            ? 'bg-sky-500 text-white border-white/40 scale-105'
                            : 'bg-slate-800 text-slate-300 border-white/15 hover:text-white'
                        }`}
                      >
                        <Icon className="w-3 h-3" />
                      </button>
                    );
                  })}
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onAdjustMessageImageSize(idx, -20);
                  }}
                  title={isId ? 'Perkecil Ukuran Foto' : 'Shrink Photo'}
                  className="w-6 h-6 rounded-full flex items-center justify-center bg-slate-800 text-slate-200 border border-white/15 hover:bg-slate-700 hover:text-white text-[12px] font-bold leading-none cursor-pointer"
                >
                  −
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onAdjustMessageImageSize(idx, 20);
                  }}
                  title={isId ? 'Perbesar Ukuran Foto' : 'Enlarge Photo'}
                  className="w-6 h-6 rounded-full flex items-center justify-center bg-slate-800 text-slate-200 border border-white/15 hover:bg-slate-700 hover:text-white text-[12px] font-bold leading-none cursor-pointer"
                >
                  +
                </button>
              </div>
            ) : undefined
          }
        />

        {/* Group Chat Sender Label */}
        {chatType === 'group' && !isMe && (() => {
          const effectiveMode =
            msg.senderNameMode && msg.senderNameMode !== 'inherit'
              ? msg.senderNameMode
              : (data.groupSenderNameMode || 'auto');
          const showLabel =
            effectiveMode !== 'off' && (effectiveMode === 'on' || isFirstInCluster);
          if (!showLabel) return null;
          return (
            <span
              className={`text-[10.5px] font-medium ml-[46px] mb-0.5 select-none leading-tight ${
                isDark ? 'text-white/60' : 'text-[#8E8E93]'
              }`}
            >
              {msg.senderName?.trim() || (isId ? 'Pengirim' : 'Sender')}
            </span>
          );
        })()}

        {/* Bubble Row with optional Group Avatar */}
        <div className={`flex items-end ${msg.type === 'deleted' ? 'justify-center w-full' : isMe ? 'justify-end' : 'justify-start'}`}>
          {msg.type !== 'deleted' && chatType === 'group' && !isMe && (() => {
            const targetNameKey = (msg.senderName || '').trim().toLowerCase();
            const resolvedMemberAvatar =
              (msg.senderAvatar && msg.senderAvatar.trim() !== ''
                ? msg.senderAvatar.trim()
                : targetNameKey
                  ? messages.find(
                      (m) =>
                        m.sender === 'them' &&
                        (m.senderName || '').trim().toLowerCase() === targetNameKey &&
                        m.senderAvatar &&
                        m.senderAvatar.trim() !== ''
                    )?.senderAvatar?.trim()
                  : undefined) || '';

            return (
              <div
                onPointerDown={isLastInCluster && onChange ? stopCanvasDrag : undefined}
                onMouseDown={isLastInCluster && onChange ? stopCanvasDrag : undefined}
                onClick={
                  isLastInCluster && onChange
                    ? (e) => {
                        e.stopPropagation();
                        triggerImageFilePicker((url) => {
                          const updated = messages.map((m, mIdx) => {
                            if (mIdx === idx) return { ...m, senderAvatar: url };
                            if (
                              targetNameKey &&
                              m.sender === 'them' &&
                              (m.senderName || '').trim().toLowerCase() === targetNameKey
                            ) {
                              return { ...m, senderAvatar: url };
                            }
                            return m;
                          });
                          onChange({ ...data, messages: updated });
                        });
                      }
                    : undefined
                }
                title={isLastInCluster && onChange ? (isId ? 'Klik untuk ganti foto profil pengirim' : 'Click to change sender profile photo') : undefined}
                className={`w-7 h-7 rounded-full overflow-hidden mr-2.5 shrink-0 flex items-center justify-center ${
                  isLastInCluster
                    ? `${isDark ? 'bg-[#2C2C2E]' : 'bg-[#D1D1D6]'} ${
                        onChange ? 'no-drag cursor-pointer hover:opacity-85 transition-opacity' : ''
                      }`
                    : 'bg-transparent pointer-events-none'
                }`}
              >
                {isLastInCluster ? (
                  resolvedMemberAvatar ? (
                    <img
                      src={resolvedMemberAvatar}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  ) : msg.senderName && msg.senderName.trim() !== '' ? (
                    <span
                      className={`text-[11px] font-semibold ${
                        isDark ? 'text-white/90' : 'text-[#555558]'
                      }`}
                    >
                      {msg.senderName.trim().charAt(0).toUpperCase()}
                    </span>
                  ) : (
                    <svg className="w-4 h-4 text-white fill-current" viewBox="0 0 24 24">
                      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                    </svg>
                  )
                ) : (
                  <div className="w-7 h-7" />
                )}
              </div>
            );
          })()}

          <div
            data-imessage-bubble-box="true"
            className={`relative flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
          >
            <IMessageTapbackBadge
              tapback={msg.tapback}
              isMe={isMe}
              reactionEmoji={msg.reactionEmoji}
              isDark={isDark}
              isId={isId}
              onClear={
                onChange
                  ? () => {
                      const updated = messages.map((m, i) =>
                        i === idx ? { ...m, tapback: 'none' as IMessageTapback, reactionEmoji: undefined } : m
                      );
                      onChange({ ...data, messages: updated });
                    }
                  : undefined
              }
            />
            {msg.stickerPeek && msg.stickerPeek.trim() !== '' && (
              <div
                onClick={
                  onChange
                    ? (e) => {
                        e.stopPropagation();
                        const updated = messages.map((m, i) =>
                          i === idx ? { ...m, stickerPeek: undefined } : m
                        );
                        onChange({ ...data, messages: updated });
                      }
                    : undefined
                }
                title={isId ? 'Klik untuk hapus stiker' : 'Click to remove sticker'}
                className={`absolute -bottom-3 z-25 pointer-events-auto cursor-pointer drop-shadow-md ${
                  isMe ? '-left-3 -rotate-6' : '-right-3 rotate-6'
                }`}
              >
                {msg.stickerPeek.startsWith('data:') ||
                msg.stickerPeek.startsWith('http') ||
                msg.stickerPeek.startsWith('blob:') ||
                msg.stickerPeek.startsWith('/') ? (
                  <img
                    src={msg.stickerPeek}
                    alt="Sticker"
                    className="w-10 h-10 object-contain"
                  />
                ) : (
                  <img
                    src={getAppleEmojiImageUrl(msg.stickerPeek)}
                    alt={msg.stickerPeek}
                    className="w-7 h-7 object-contain"
                  />
                )}
              </div>
            )}

            {msg.showReplyQuote && msg.replyToText && (
              <div
                className={`mb-1 px-2.5 py-1 rounded-[12px] text-[11px] leading-tight border-l-2 border-purple-400 max-w-full ${
                  isDark ? 'bg-white/10 text-white/80' : 'bg-black/6 text-slate-700'
                }`}
              >
                {msg.replyToSender && (
                  <div className="font-semibold text-[10px] opacity-80 truncate">{msg.replyToSender}</div>
                )}
                <div className="truncate opacity-85">{msg.replyToText}</div>
              </div>
            )}

            {msg.type === 'typing' ? (
              <ChatTypingBubble bgColor={currentBg} dotColor={currentText} isDark={isDark} />
            ) : msg.type === 'sticker' ? (
              <div className="w-[104px] h-[104px] flex items-center justify-center">
                {msg.stickerUrl ? (
                  <img src={msg.stickerUrl} alt="Sticker" className="w-full h-full object-contain drop-shadow-sm" />
                ) : (
                  <span className="text-[64px] leading-none">{msg.text || '😂'}</span>
                )}
              </div>
            ) : msg.type === 'gif' ? (
              <ChatGifVideoCard
                imageUrl={imgs[0]}
                caption={msg.text}
                bgColor={currentBg}
                textColor={currentText}
                isDark={isDark}
              />
            ) : msg.type === 'voice_note' ? (
              <ChatSimpleVoiceCard
                duration={msg.voiceDuration || '0:12'}
                bgColor={currentBg}
                textColor={currentText}
                isOutgoing={isMe}
                isDark={isDark}
              />
            ) : msg.type === 'call' || msg.type === 'video_call' || msg.type === 'missed_call' || msg.type === 'missed_video_call' ? (
              <ChatCallCard
                kind={msg.type}
                label={msg.text}
                bgColor={currentBg}
                textColor={currentText}
                isOutgoing={isMe}
                isDark={isDark}
              />
            ) : msg.type === 'view_once' ? (
              <ChatViewOnceCard
                label={msg.text || (msg.viewOnceOpened ? (isId ? 'Dibuka' : 'Opened') : (isId ? 'Foto' : 'Photo'))}
                opened={Boolean(msg.viewOnceOpened)}
                bgColor={currentBg}
                textColor={currentText}
                isOutgoing={isMe}
                isDark={isDark}
              />
            ) : msg.type === 'document' ? (
              <ChatDocumentCard
                fileName={msg.fileName}
                fileSize={msg.fileSize}
                fileExtension={msg.fileExtension}
                caption={msg.text}
                bgColor={currentBg}
                textColor={currentText}
                isDark={isDark}
              />
            ) : msg.type === 'location' ? (
              <ChatLocationCard
                locationName={msg.locationName}
                locationAddress={msg.locationAddress}
                locationType={msg.locationType}
                locationUntil={msg.locationUntil}
                locationAvatar={msg.locationAvatar || (!isMe ? contactAvatar : undefined)}
                sharerName={isMe ? (isId ? 'Kamu' : 'You') : (msg.senderName || contactName || (isId ? 'Pengguna' : 'User'))}
                bgColor={currentBg}
                textColor={currentText}
                isOutgoing={isMe}
                isDark={isDark}
              />
            ) : msg.type === 'deleted' ? (
              <div className="w-full flex justify-center py-0.5">
                {editingId === msg.id ? (
                  <input
                    autoFocus
                    type="text"
                    value={editingText}
                    onChange={(e) => setEditingText(e.target.value)}
                    onBlur={() => handleSaveEdit(msg.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleSaveEdit(msg.id);
                      } else if (e.key === 'Escape') {
                        setEditingId(null);
                      }
                    }}
                    className={`text-center text-[11.5px] px-2 py-0.5 rounded border outline-none ${
                      isDark
                        ? 'bg-[#1C1C1E] text-white border-neutral-600'
                        : 'bg-white text-black border-purple-400'
                    }`}
                  />
                ) : (
                  <span
                    onClick={(e) => {
                      if (!onChange || editingId !== null || menuOpen) return;
                      e.stopPropagation();
                      handleStartEdit(msg);
                    }}
                    className="text-[11.5px] font-medium tracking-[-0.1px] text-center cursor-pointer select-none"
                    style={{ color: isDark ? 'rgba(255, 255, 255, 0.5)' : '#8E8E93' }}
                  >
                    {msg.text && msg.text.trim() !== ''
                      ? msg.text
                      : isMe
                      ? 'You unsent a message'
                      : `${msg.senderName || contactName || 'User'} unsent a message`}
                  </span>
                )}
              </div>
            ) : (
              <>
                {hasImages && (
                  <IMessagePhotoGallery
                    imgs={imgs}
                    photoLayout={msg.photoLayout}
                    msgImageSize={msgImageSize}
                    isMe={isMe}
                    isDark={isDark}
                    hasText={hasText}
                  />
                )}

                {(hasText || !hasImages) && (
                  <div
                    title={isId ? 'Klik 1x untuk edit/geser • Klik 2x untuk menu iMessage' : 'Click to edit/move • Double-click for iMessage menu'}
                    style={bubbleInlineStyle}
                    className="relative px-3.5 py-[7.5px] font-normal break-words cursor-pointer"
                  >
                    {editingId === msg.id ? (
                      <textarea
                        autoFocus
                        rows={2}
                        value={editingText}
                        onChange={(e) => setEditingText(e.target.value)}
                        onBlur={() => handleSaveEdit(msg.id)}
                        onClick={(e) => e.stopPropagation()}
                        onDoubleClick={(e) => e.stopPropagation()}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            handleSaveEdit(msg.id);
                          }
                        }}
                        placeholder={isId ? 'Kirim pesan' : 'Send a message'}
                        className={`w-full min-w-[140px] ${
                          isDark
                            ? 'bg-[#1C1C1E] text-white border-neutral-600'
                            : 'bg-white text-black border-purple-400'
                        } border rounded p-1 text-[14px] outline-none resize-none font-normal relative z-10`}
                      />
                    ) : (
                      <span
                        onClick={(e) => {
                          if (!onChange || editingId !== null || menuOpen) return;
                          e.stopPropagation();
                          dragControls.setActiveBubbleIndex(idx);
                          clearSingleClickTimer();
                          singleClickTimerRef.current = window.setTimeout(() => {
                            singleClickTimerRef.current = null;
                            handleStartEdit(msg);
                          }, 220);
                        }}
                        title={isId ? 'Klik teks untuk edit • Klik 2x untuk menu iMessage' : 'Click text to edit • Double-click for iMessage menu'}
                        className="cursor-pointer"
                      >
                        {renderChatFormattedTextWithAppleEmojis(
                          msg.text && msg.text.trim() !== '' ? msg.text : (isId ? 'Kirim pesan' : 'Send a message')
                        )}
                      </span>
                    )}

                    {showTail && (
                      <IMessageBubbleTail
                        tailCornerRadius={tailCornerRadius}
                        isMe={isMe}
                        fillColor={currentBg}
                        hasGlassBorder={hasGlassBorder}
                      />
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        {/* Replies Thread Indicator */}
        {hasReplies && (
          <div
            className={`flex items-center gap-[2px] mt-[4px] text-[11.5px] font-medium tracking-[-0.1px] ${
              isMe ? 'justify-end pr-0.5' : 'justify-start pl-0.5'
            }`}
            style={{
              color: isDark ? 'rgba(255, 255, 255, 0.88)' : currentAccent,
            }}
          >
            <span>{msg.repliesText}</span>
            <ChevronRight className="w-[11px] h-[11px] opacity-85" strokeWidth={2.2} />
          </div>
        )}

        {/* Optional Replay Indicator */}
        {msg.showReplay && (
          <div
            className="flex items-center space-x-1 mt-0.5 text-[11px] font-semibold tracking-tight"
            style={{ color: currentAccent }}
          >
            <svg
              width="11"
              height="11"
              viewBox="0 0 24 24"
              fill="none"
              stroke={currentAccent}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M1 4v6h6" />
              <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
            </svg>
            <span>{isId ? 'Putar Ulang' : 'Replay'}</span>
          </div>
        )}

        {/* Show Seen Status (Read HH.MM / Delivered) */}
        {isLastOutgoing &&
          data.showSeenStatusPreview !== false &&
          (data.seenStatus === 'read' || data.seenStatus === 'delivered') && (
            <div
              className="w-full text-right text-[11px] font-medium tracking-[-0.1px] mt-[3px] pr-0.5 select-none"
              style={{ color: isDark ? 'rgba(255, 255, 255, 0.55)' : '#8E8E93' }}
            >
              {data.seenStatus === 'read'
                ? `Read ${data.seenTime?.trim() || '15.08'}`
                : 'Delivered'}
            </div>
          )}
      </div>
    </div>
  );
};
