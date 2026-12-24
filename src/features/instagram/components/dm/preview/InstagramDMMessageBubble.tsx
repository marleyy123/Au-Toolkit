import React, { useMemo } from 'react';
import { InstagramDMNoteReplyPreview } from '../noteReply/InstagramDMNoteReplyPreview';
import { InstagramDMData, InstagramDMMessage } from '../../../../../types';
import { IOSEmojiText } from '../../../../../utils/iosEmoji';
import { splitEmojiGraphemes } from '../../../../../utils/emojiUtils';
import { normalizeColor } from '../../../../../utils/colorUtils';
import { useLanguage } from '../../../../../context/LanguageContext';
import { ChatBubbleShiftControls } from '../../../../../components/ChatBubbleShiftControls';
import { ChatBubbleContextMenu } from '../../../../../components/ChatBubbleContextMenu';
import {
  ChatCallCard,
  ChatDocumentCard,
  ChatGifVideoCard,
  ChatLocationCard,
  ChatSimpleVoiceCard,
  ChatTypingBubble,
  ChatViewOnceCard,
} from '../../../../../components/ChatRichAttachments';
import {
  stopCanvasDrag,
  triggerImageFilePicker,
} from '../../../../../components/InlinePreviewControls';
import { DragBubbleState } from '../../../../../utils/useChatBubbleDrag';

export const MediaStack: React.FC<{
  photoStack?: string[];
  photoCount?: number;
  isOutgoing?: boolean;
}> = ({ photoStack, isOutgoing = true }) => {
  if (!photoStack || photoStack.length === 0 || photoStack.every((p) => !p)) {
    return null;
  }
  const photos = (photoStack || []).filter((p) => typeof p === 'string' && p.trim() !== '');
  if (photos.length === 0) return null;

  return (
    <div className={`flex flex-col ${isOutgoing ? 'items-end' : 'items-start'} my-1 w-full overflow-x-hidden`}>
      <div className="relative w-[110px] h-[140px] shrink-0 my-1">
        {photos[2] && (
          <div className="absolute inset-0 rounded-2xl overflow-hidden shadow-md transform -rotate-6 -translate-x-2 -translate-y-1 bg-neutral-800 border border-white/10 scale-95">
            <img src={photos[2]} alt="" className="w-full h-full object-cover block" />
          </div>
        )}
        {photos[1] && (
          <div className="absolute inset-0 rounded-2xl overflow-hidden shadow-md transform rotate-4 translate-x-1.5 -translate-y-0.5 bg-neutral-800 border border-white/10 scale-98">
            <img src={photos[1]} alt="" className="w-full h-full object-cover block" />
          </div>
        )}
        {photos[0] && (
          <div className="absolute inset-0 rounded-2xl overflow-hidden shadow-xl transform rotate-0 bg-neutral-800 border border-white/10">
            <img src={photos[0]} alt="" className="w-full h-full object-cover block" />
          </div>
        )}
      </div>
    </div>
  );
};

export const InstagramDMMessageBubble: React.FC<{
  msg: InstagramDMMessage;
  data: InstagramDMData;
  isDark: boolean;
  index: number;
  isPrevSame: boolean;
  isNextSame: boolean;
  isLastOutgoing?: boolean;
  isEditing?: boolean;
  editingText?: string;
  onStartEdit?: (id: string, currentText: string) => void;
  onSaveEdit?: (id: string, newText: string) => void;
  onCancelEdit?: () => void;
  onEditingTextChange?: (text: string) => void;
  onMoveMessageUp?: (index: number) => void;
  onMoveMessageDown?: (index: number) => void;
  onToggleMessageSide?: (index: number) => void;
  renderInteractiveTimestamp?: (msg: InstagramDMMessage, index: number) => React.ReactNode;
  dragControls?: DragBubbleState;
  isAnyEditing?: boolean;
  onFocusMenuChange?: (focused: boolean) => void;
  onChange?: (data: InstagramDMData) => void;
}> = ({
  msg,
  data,
  isDark,
  index,
  isPrevSame,
  isNextSame,
  isLastOutgoing,
  isEditing,
  editingText,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onEditingTextChange,
  onMoveMessageUp,
  onMoveMessageDown,
  onToggleMessageSide,
  renderInteractiveTimestamp,
  dragControls,
  isAnyEditing = false,
  onFocusMenuChange,
  onChange,
}) => {
  const { language } = useLanguage();
  const [isSeenFocused, setIsSeenFocused] = React.useState(false);
  const [bubbleMenuMode, setBubbleMenuMode] = React.useState<'click' | 'dblclick' | null>(null);
  const isOutgoing = msg.sender === 'outgoing';
  const msgType = msg.type || (msg.stickerUrl ? 'sticker' : msg.imageUrl ? 'image' : 'text');

  // System / Timestamp divider row
  if (msgType === 'system' || msg.sender === 'system') {
    return (
      <div
        data-chat-msg-idx={index}
        draggable={!isAnyEditing}
        onDragStart={(e) => dragControls?.handleDragStart(index, e)}
        onDragOver={(e) => dragControls?.handleDragOver(index, e)}
        onDrop={(e) => dragControls?.handleDrop(index, e)}
        onDragEnd={dragControls?.handleDragEnd}
        className={`text-center my-2.5 select-none w-full flex justify-center ${dragControls?.getDropIndicatorClass(index) || ''}`}
      >
        <span
          className={`text-[10.5px] font-semibold tracking-wider uppercase ${
            !data.useCustomTheme ? (isDark ? 'text-neutral-500' : 'text-slate-400') : ''
          }`}
          style={{
            color:
              data.useCustomTheme && data.customSecondaryTextColor
                ? normalizeColor(data.customSecondaryTextColor)
                : undefined,
          }}
        >
          {renderInteractiveTimestamp ? (
            renderInteractiveTimestamp({ ...msg, time: msg.time || msg.text || 'TODAY' }, index)
          ) : (
            <IOSEmojiText text={msg.text || msg.time || 'TODAY'} />
          )}
        </span>
      </div>
    );
  }

  const isSeenVisible =
    isOutgoing &&
    (msg.showSeen !== undefined
      ? msg.showSeen
      : data.showSeenStatus !== false && Boolean(isLastOutgoing));
  const rawSeenValue =
    msg.seenText !== undefined && msg.seenText !== '' ? msg.seenText : (data.seenText ?? '');
  const cleanSeenDraft =
    rawSeenValue === 'Seen 56m ago' || rawSeenValue === 'Dilihat 56m lalu' ? '' : rawSeenValue;
  const effectiveSeenText = cleanSeenDraft.trim() || 'Seen 56m ago';

  const getOutgoingStyle = (): React.CSSProperties => {
    if (data.useCustomTheme && data.customOutgoingBg) {
      const norm = normalizeColor(data.customOutgoingBg);
      return { background: norm, backgroundColor: norm };
    }
    if (!isDark) {
      return { background: '#a855f7', backgroundColor: '#a855f7' };
    }
    return {
      background: 'linear-gradient(180deg, #a855f7 0%, #3b82f6 100%)',
    };
  };

  const getIncomingStyle = (): React.CSSProperties => {
    if (data.useCustomTheme && data.customIncomingBg) {
      const normBg = normalizeColor(data.customIncomingBg);
      const normText = normalizeColor(data.customTextColor);
      return {
        background: normBg,
        backgroundColor: normBg,
        color: normText || (isDark ? '#ffffff' : '#000000'),
      };
    }
    return {};
  };

  const incomingBgClass = isDark ? 'bg-[#262626] text-white' : 'bg-[#eef1f5] text-slate-900';

  const sameGap = (data.sameSenderGap ?? 0) + 2;
  const diffGap = data.differentSenderGap ?? 6;
  const marginTopVal = isPrevSame ? sameGap : diffGap;
  const roundness = data.bubbleRoundness ?? 22;

  const getBubbleBorderRadius = () => {
    const r = roundness;
    const sm = Math.min(4, r);

    if (isOutgoing) {
      if (!isPrevSame && !isNextSame) return `${r}px ${r}px ${r}px ${r}px`;
      if (!isPrevSame && isNextSame) return `${r}px ${r}px ${sm}px ${r}px`;
      if (isPrevSame && isNextSame) return `${r}px ${sm}px ${sm}px ${r}px`;
      if (isPrevSame && !isNextSame) return `${r}px ${sm}px ${r}px ${r}px`;
    } else {
      if (!isPrevSame && !isNextSame) return `${r}px ${r}px ${r}px ${r}px`;
      if (!isPrevSame && isNextSame) return `${r}px ${r}px ${r}px ${sm}px`;
      if (isPrevSame && isNextSame) return `${sm}px ${r}px ${r}px ${sm}px`;
      if (isPrevSame && !isNextSame) return `${sm}px ${r}px ${r}px ${r}px`;
    }
    return `${r}px`;
  };

  const senderNameText =
    msg.senderName?.trim() ||
    (data.isGroupChat ? 'username' : (data.name || data.username || 'User'));
  const defaultSenderColor =
    data.useCustomTheme && data.customSecondaryTextColor
      ? normalizeColor(data.customSecondaryTextColor)
      : (isDark ? '#a3a3a3' : '#737373');
  const effectiveSenderColor = msg.senderColor ? normalizeColor(msg.senderColor) : defaultSenderColor;
  const reactionEmoji = msg.reactionEmoji || msg.reaction || (msg.isLiked ? '❤️' : '');

  const resolvedIncomingAvatar = useMemo(() => {
    if (msg.senderAvatar && msg.senderAvatar.trim() !== '') return msg.senderAvatar.trim();
    if (data.isGroupChat && msg.senderName && msg.senderName.trim() !== '') {
      const targetKey = msg.senderName.trim().toLowerCase();
      const matched = (data.messages || []).find(
        (m) =>
          m.sender === 'incoming' &&
          m.senderName?.trim().toLowerCase() === targetKey &&
          m.senderAvatar &&
          m.senderAvatar.trim() !== ''
      );
      if (matched?.senderAvatar) return matched.senderAvatar.trim();
    }
    if (!data.isGroupChat && data.avatar && data.avatar.trim() !== '') return data.avatar.trim();
    return '';
  }, [msg.senderAvatar, msg.senderName, data.isGroupChat, data.messages, data.avatar]);

  const isRichCardType =
    msgType === 'sticker' ||
    msgType === 'voice_note' ||
    msgType === 'call' ||
    msgType === 'video_call' ||
    msgType === 'missed_call' ||
    msgType === 'missed_video_call' ||
    msgType === 'document' ||
    msgType === 'view_once' ||
    msgType === 'location' ||
    msgType === 'typing' ||
    msgType === 'gif';

  return (
    <div
      data-chat-msg-idx={index}
      draggable={!isAnyEditing}
      onDragStart={(e) => dragControls?.handleDragStart(index, e)}
      onDragOver={(e) => dragControls?.handleDragOver(index, e)}
      onDrop={(e) => dragControls?.handleDrop(index, e)}
      onDragEnd={dragControls?.handleDragEnd}
      onTouchStart={(e) => dragControls?.handleTouchStart(index, e)}
      onTouchMove={(e) => dragControls?.handleTouchMove(index, e)}
      onTouchEnd={dragControls?.handleTouchEnd}
      style={{
        marginTop: `${marginTopVal}px`,
        ...(dragControls?.getTouchSlideStyle(index) || {}),
      }}
      className={`flex flex-col ${isOutgoing ? 'items-end' : 'items-start'} w-full transition-all ${dragControls?.getDropIndicatorClass(index) || ''}`}
    >
      {msg.time?.trim() && data.showTimestamps !== false && (
        <div className="text-center my-2 select-none w-full flex justify-center">
          <span
            className={`text-[10.5px] font-semibold tracking-wider uppercase ${
              !data.useCustomTheme ? (isDark ? 'text-neutral-500' : 'text-slate-400') : ''
            }`}
            style={{
              color:
                data.useCustomTheme && data.customSecondaryTextColor
                  ? normalizeColor(data.customSecondaryTextColor)
                  : undefined,
            }}
          >
            {renderInteractiveTimestamp ? renderInteractiveTimestamp(msg, index) : <IOSEmojiText text={msg.time || ''} />}
          </span>
        </div>
      )}

      {/* Group Chat Sender Name */}
      {!isOutgoing && data.isGroupChat && !isPrevSame && (
        <span
          className="text-[11px] font-semibold mb-0.5 ml-9 select-none"
          style={{ color: effectiveSenderColor }}
        >
          <IOSEmojiText text={senderNameText} />
        </span>
      )}

      {/* Multiple Images Stack */}
      {((msg.photoCount && msg.photoCount > 1) || (msg.photoStack && msg.photoStack.length > 1)) && (
        <MediaStack photoStack={msg.photoStack} photoCount={msg.photoCount} isOutgoing={isOutgoing} />
      )}

      {/* Story Reply Message Block */}
      {(msg.isStoryReply || msg.storyReplyImageUrl) && (
        <div className={`flex flex-col ${isOutgoing ? 'items-end' : 'items-start ml-9'} my-1 space-y-1 w-full max-w-[84%]`}>
          <span
            className={`text-[11.5px] font-medium leading-tight ${
              !data.useCustomTheme ? (isDark ? 'text-neutral-400' : 'text-slate-500') : ''
            }`}
            style={{
              color:
                data.useCustomTheme && data.customSecondaryTextColor
                  ? normalizeColor(data.customSecondaryTextColor)
                  : undefined,
            }}
          >
            <IOSEmojiText
              text={
                isOutgoing
                  ? (language === 'id' ? 'Anda membalas cerita mereka' : 'You replied to their story')
                  : (language === 'id' ? 'Membalas cerita Anda' : 'Replied to your story')
              }
            />
          </span>
          <div className="flex items-center gap-2 pl-1">
            <div
              style={{
                backgroundColor: msg.replyBarColor || (isDark ? '#6b7280' : '#9ca3af'),
              }}
              className="w-[3.5px] rounded-full self-stretch shrink-0 min-h-[132px]"
            />
            {msg.storyReplyImageUrl && msg.storyReplyImageUrl.trim() !== '' ? (
              <div className="w-[74px] h-[132px] rounded-xl overflow-hidden shadow-sm bg-neutral-800 shrink-0">
                <img
                  src={msg.storyReplyImageUrl.trim()}
                  alt="Story reply preview"
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div
                className={`w-[74px] h-[132px] rounded-xl border-2 shrink-0 flex items-center justify-center ${
                  isDark ? 'border-white bg-white/5 text-white/60' : 'border-black bg-black/5 text-black/60'
                }`}
              >
                <span className="text-[9px] font-semibold tracking-tight uppercase opacity-60">Story</span>
              </div>
            )}
          </div>
        </div>
      )}

      <InstagramDMNoteReplyPreview message={msg} data={data} />

      {/* Message Row */}
      {(isRichCardType ||
        msg.text !== undefined ||
        msgType === 'deleted' ||
        (msg.imageUrl && (!msg.photoCount || msg.photoCount <= 1)) ||
        (!msg.storyReplyImageUrl && (!msg.photoStack || msg.photoStack.length === 0))) && (
        <div className={`flex items-end space-x-2 max-w-[78%] ${isOutgoing ? 'flex-row-reverse space-x-reverse' : 'flex-row'}`}>
          {!isOutgoing && (
            <div className="w-7 h-7 shrink-0 mb-0.5">
              {!isNextSame ? (
                <div
                  onPointerDown={onChange ? stopCanvasDrag : undefined}
                  onMouseDown={onChange ? stopCanvasDrag : undefined}
                  onClick={(e) => {
                    if (!onChange) return;
                    e.stopPropagation();
                    triggerImageFilePicker((url) => {
                      if (data.isGroupChat) {
                        const senderKey = (msg.senderName || '').trim().toLowerCase();
                        const nextMsgs = (data.messages || []).map((item, idx) => {
                          if (idx === index) return { ...item, senderAvatar: url };
                          if (senderKey && (item.senderName || '').trim().toLowerCase() === senderKey) {
                            return { ...item, senderAvatar: url };
                          }
                          return item;
                        });
                        onChange({ ...data, messages: nextMsgs });
                      } else {
                        onChange({ ...data, avatar: url });
                      }
                    });
                  }}
                  title={
                    onChange
                      ? (language === 'id' ? 'Klik untuk ganti foto pengirim' : 'Click to upload sender avatar')
                      : undefined
                  }
                  className={`w-7 h-7 rounded-full overflow-hidden bg-neutral-800 flex items-center justify-center ${
                    onChange ? 'no-drag cursor-pointer hover:opacity-85 transition-opacity' : ''
                  }`}
                >
                  {resolvedIncomingAvatar ? (
                    <img src={resolvedIncomingAvatar} alt={senderNameText} className="w-full h-full object-cover block" />
                  ) : (
                    <div className="w-full h-full bg-neutral-700 flex items-center justify-center text-[10px] text-neutral-300 font-bold">
                      <IOSEmojiText text={(splitEmojiGraphemes(senderNameText)[0] || 'IG').toUpperCase()} />
                    </div>
                  )}
                </div>
              ) : (
                <div className="w-7 h-7" />
              )}
            </div>
          )}

          <div
            onClick={(e) => {
              e.stopPropagation();
              setBubbleMenuMode((prev) => {
                if (prev) {
                  onFocusMenuChange?.(false);
                  return null;
                }
                return 'click';
              });
            }}
            onDoubleClick={(e) => {
              e.stopPropagation();
              setBubbleMenuMode('dblclick');
              onFocusMenuChange?.(true);
            }}
            className={`relative group w-fit max-w-full flex flex-col ${isOutgoing ? 'items-end' : 'items-start'}`}
          >
            <ChatBubbleContextMenu
              open={bubbleMenuMode !== null}
              showEmojiBar={bubbleMenuMode === 'dblclick'}
              isOutgoing={isOutgoing}
              text={msg.text || ''}
              time={msg.time || ''}
              isRead={msg.showSeen}
              canMoveUp={index > 0}
              canMoveDown={index < (data.messages?.length || 0) - 1}
              onClose={() => {
                setBubbleMenuMode(null);
                onFocusMenuChange?.(false);
              }}
              onMoveUp={() => onMoveMessageUp?.(index)}
              onMoveDown={() => onMoveMessageDown?.(index)}
              onSetSide={(nextOutgoing) => {
                if (nextOutgoing !== isOutgoing) onToggleMessageSide?.(index);
              }}
              onUpdateText={(newText) => {
                if (!onChange) return;
                const next = [...(data.messages || [])];
                next[index] = { ...next[index], text: newText };
                onChange({ ...data, messages: next });
              }}
              onUpdateTime={(newTime) => {
                if (!onChange) return;
                const next = [...(data.messages || [])];
                next[index] = { ...next[index], time: newTime };
                onChange({ ...data, messages: next });
              }}
              onToggleRead={() => {
                if (!onChange) return;
                const next = [...(data.messages || [])];
                next[index] = { ...next[index], showSeen: !next[index].showSeen };
                onChange({ ...data, messages: next });
              }}
              onSelectEmoji={(emoji) => {
                if (!onChange) return;
                const next = [...(data.messages || [])];
                next[index] = {
                  ...next[index],
                  reaction: emoji,
                  reactionEmoji: emoji,
                  isLiked: emoji === '❤️',
                };
                onChange({ ...data, messages: next });
                setBubbleMenuMode(null);
                onFocusMenuChange?.(false);
              }}
              onDelete={() => {
                if (!onChange) return;
                onChange({ ...data, messages: (data.messages || []).filter((_, i) => i !== index) });
                setBubbleMenuMode(null);
              }}
            />
            <ChatBubbleShiftControls
              isOutgoing={isOutgoing}
              canMoveUp={index > 0}
              canMoveDown={index < (data.messages?.length || 0) - 1}
              onMoveUp={() => onMoveMessageUp?.(index)}
              onMoveDown={() => onMoveMessageDown?.(index)}
              onToggleSide={() => onToggleMessageSide?.(index)}
            />

            {/* Quoted Reply Box */}
            {(msg.showReplyQuote || msg.replyToText || msg.replyToSender) && (
              <div className={`mb-1.5 flex flex-col ${isOutgoing ? 'items-end' : 'items-start'} max-w-full`}>
                <span
                  style={{ color: msg.replySenderColor || undefined }}
                  className={`text-[11px] font-medium leading-tight mb-1 px-1 select-none ${
                    !msg.replySenderColor ? (isDark ? 'text-neutral-400' : 'text-neutral-500') : ''
                  }`}
                >
                  <IOSEmojiText
                    text={
                      msg.replyToSender &&
                      !msg.replyToSender.toLowerCase().includes('you replied') &&
                      !msg.replyToSender.toLowerCase().includes('anda membalas') &&
                      !msg.replyToSender.toLowerCase().includes('replied to you') &&
                      !msg.replyToSender.toLowerCase().includes('membalas anda')
                        ? msg.replyToSender
                        : isOutgoing
                          ? (language === 'id' ? 'Anda membalas' : 'You replied')
                          : (language === 'id' ? 'Membalas Anda' : 'Replied to you')
                    }
                  />
                </span>
                <div className={`flex items-center gap-1.5 max-w-full ${isOutgoing ? 'flex-row' : 'flex-row-reverse'}`}>
                  <div
                    className={`px-3.5 py-1.5 rounded-[18px] text-[13px] leading-snug w-fit max-w-full break-words select-none ${
                      isDark
                        ? 'bg-[#262626] text-neutral-400 border border-neutral-800/80 shadow-2xs'
                        : 'bg-neutral-200 text-neutral-600 border border-neutral-300/60 shadow-2xs'
                    }`}
                  >
                    <IOSEmojiText text={msg.replyToText || (language === 'id' ? 'Pesan' : 'Message')} />
                  </div>
                  <div
                    style={{
                      backgroundColor: msg.replyBarColor || (isDark ? '#525252' : '#d4d4d4'),
                    }}
                    className="w-[3px] h-[22px] rounded-full shrink-0"
                  />
                </div>
              </div>
            )}

            {/* Rich Attachments from Plus (+) Sheet */}
            {msgType === 'sticker' && (msg.stickerUrl || msg.imageUrl) && (
              <img
                src={(msg.stickerUrl || msg.imageUrl || '').trim()}
                alt="sticker"
                className="w-[104px] h-[104px] object-contain drop-shadow-sm select-none pointer-events-none"
              />
            )}

            {msgType === 'voice_note' && (
              <ChatSimpleVoiceCard
                duration={msg.voiceDuration || '0:12'}
                bgStyle={isOutgoing ? getOutgoingStyle() : getIncomingStyle()}
                isOutgoing={isOutgoing}
                isDark={isDark}
              />
            )}

            {(msgType === 'call' ||
              msgType === 'video_call' ||
              msgType === 'missed_call' ||
              msgType === 'missed_video_call') && (
              <ChatCallCard
                kind={msgType}
                label={msg.text}
                bgStyle={isOutgoing ? getOutgoingStyle() : getIncomingStyle()}
                isOutgoing={isOutgoing}
                isDark={isDark}
              />
            )}

            {msgType === 'document' && (
              <ChatDocumentCard
                fileName={msg.fileName}
                fileSize={msg.fileSize}
                fileExtension={msg.fileExtension}
                caption={msg.text}
                bgStyle={isOutgoing ? getOutgoingStyle() : getIncomingStyle()}
                isDark={isDark}
              />
            )}

            {msgType === 'view_once' && (
              <ChatViewOnceCard
                label={msg.text}
                opened={msg.viewOnceOpened}
                bgStyle={isOutgoing ? getOutgoingStyle() : getIncomingStyle()}
                isOutgoing={isOutgoing}
                isDark={isDark}
              />
            )}

            {msgType === 'location' && (
              <ChatLocationCard
                locationName={msg.locationName}
                locationAddress={msg.locationAddress}
                locationType={msg.locationType}
                locationUntil={msg.locationUntil}
                locationAvatar={msg.locationAvatar}
                sharerName={isOutgoing ? 'You' : senderNameText}
                bgStyle={isOutgoing ? getOutgoingStyle() : getIncomingStyle()}
                isOutgoing={isOutgoing}
                isDark={isDark}
              />
            )}

            {msgType === 'typing' && <ChatTypingBubble isDark={isDark} />}

            {msgType === 'gif' && (
              <ChatGifVideoCard imageUrl={msg.imageUrl} caption={msg.text} isDark={isDark} />
            )}

            {/* Attached Single Photo */}
            {!isRichCardType &&
              msg.imageUrl &&
              msg.imageUrl.trim() !== '' &&
              (!msg.photoCount || msg.photoCount <= 1) && (
                <div
                  style={{ borderRadius: getBubbleBorderRadius() }}
                  className="mb-1 overflow-hidden max-w-[165px] border border-white/10 shadow-md"
                >
                  <img src={msg.imageUrl.trim()} alt="" className="w-full h-auto object-cover block max-h-[190px]" />
                </div>
              )}

            {/* Bubble Text */}
            {!isRichCardType &&
              (msg.isRecalled || msgType === 'deleted' ? (
                <div
                  style={{
                    borderRadius: getBubbleBorderRadius(),
                    ...(isOutgoing ? getOutgoingStyle() : getIncomingStyle()),
                  }}
                  className={`w-fit max-w-full px-3.5 py-2 text-[13.5px] leading-[1.35] tracking-tight font-normal italic opacity-80 break-words flex items-center gap-1.5 select-none shadow-xs ${
                    isOutgoing
                      ? 'text-white'
                      : (!data.useCustomTheme || !data.customIncomingBg ? incomingBgClass : '')
                  }`}
                >
                  <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 opacity-70">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
                  </svg>
                  <span>
                    <IOSEmojiText
                      text={
                        msg.text &&
                        !msg.text.includes('Send a message') &&
                        !msg.text.includes('Kirim pesan')
                          ? msg.text
                          : isOutgoing
                          ? (language === 'id' ? 'Anda membatalkan pengiriman pesan' : 'You unsent a message')
                          : (language === 'id' ? 'Pesan telah dibatalkan' : 'Message unsent')
                      }
                    />
                  </span>
                </div>
              ) : (
                ((msg.text !== undefined && (msg.text !== '' || !msg.imageUrl)) ||
                  (!msg.imageUrl &&
                    !msg.storyReplyImageUrl &&
                    (!msg.photoStack || msg.photoStack.length === 0))) && (
                  <div
                    style={{
                      borderRadius: getBubbleBorderRadius(),
                      ...(isOutgoing ? getOutgoingStyle() : getIncomingStyle()),
                    }}
                    className={`w-fit max-w-full px-4 py-2.5 text-[14.5px] leading-[1.35] tracking-tight font-normal break-words whitespace-pre-wrap h-auto overflow-visible shadow-xs ${
                      isOutgoing
                        ? 'text-white'
                        : (!data.useCustomTheme || !data.customIncomingBg ? incomingBgClass : '')
                    }`}
                  >
                    {isEditing ? (
                      <textarea
                        autoFocus
                        rows={1}
                        value={editingText}
                        onChange={(e) => onEditingTextChange?.(e.target.value)}
                        onBlur={() => onSaveEdit?.(msg.id, editingText || '')}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            onSaveEdit?.(msg.id, editingText || '');
                          } else if (e.key === 'Escape') {
                            e.preventDefault();
                            onCancelEdit?.();
                          }
                        }}
                        className="w-full bg-transparent border-b border-dashed border-sky-300 focus:outline-none text-[14.5px] font-sans leading-[1.35] p-0 resize-none text-current min-w-[70px]"
                      />
                    ) : (
                      <span
                        onClick={() => onStartEdit?.(msg.id, msg.text || '')}
                        className="cursor-pointer hover:opacity-90 rounded-xs transition-opacity"
                        title={language === 'id' ? 'Klik untuk edit teks langsung' : 'Click to inline edit text'}
                      >
                        <IOSEmojiText
                          text={msg.text?.trim() ? msg.text : (language === 'id' ? 'Kirim pesan' : 'Send a message')}
                        />
                      </span>
                    )}
                  </div>
                )
              ))}

            {reactionEmoji && (
              <div
                onClick={
                  onChange
                    ? (e) => {
                        e.stopPropagation();
                        const next = [...(data.messages || [])];
                        next[index] = {
                          ...next[index],
                          reaction: undefined,
                          reactionEmoji: undefined,
                          isLiked: false,
                        };
                        onChange({ ...data, messages: next });
                      }
                    : undefined
                }
                className={`relative -mt-1.5 ${isOutgoing ? 'self-end mr-2' : 'self-start ml-2'} z-20 select-none flex items-center justify-center ${
                  isDark
                    ? 'bg-[#262626] border-neutral-700 text-white shadow-sm'
                    : 'bg-white border-slate-200/90 text-slate-900 shadow-2xs'
                } border rounded-full px-1.5 py-0.5 min-w-[24px] h-[22px] ${onChange ? 'cursor-pointer hover:scale-105 transition-transform' : ''}`}
                aria-label={`Reaction ${reactionEmoji}`}
              >
                <span className="text-[12px] leading-none inline-flex items-center justify-center">
                  <IOSEmojiText text={reactionEmoji} />
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      {isSeenVisible && (
        <div className="relative self-end mt-1 pr-1 flex items-center justify-end max-w-[75%]">
          {(!isSeenFocused || !onChange) && (
            <span
              className={`text-[11.5px] font-normal leading-tight tracking-tight select-none text-right ${
                !data.useCustomTheme ? (isDark ? 'text-neutral-400' : 'text-slate-500') : ''
              }`}
              style={{
                color:
                  data.useCustomTheme && data.customSecondaryTextColor
                    ? normalizeColor(data.customSecondaryTextColor)
                    : undefined,
              }}
            >
              <IOSEmojiText text={effectiveSeenText} />
            </span>
          )}
          {onChange && (
            <input
              type="text"
              value={cleanSeenDraft}
              onChange={(event) => {
                const value = event.target.value;
                const updatedMessages = (data.messages || []).map((item) =>
                  item.id === msg.id ? { ...item, showSeen: true, seenText: value } : item
                );
                onChange({ ...data, seenText: value, messages: updatedMessages });
              }}
              onFocus={() => setIsSeenFocused(true)}
              onBlur={() => setIsSeenFocused(false)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === 'Escape') event.currentTarget.blur();
              }}
              placeholder="Seen 56m ago"
              className={
                isSeenFocused
                  ? `bg-transparent border-none outline-none text-[11.5px] font-normal leading-tight tracking-tight text-right py-0 m-0 p-0 focus:ring-0 placeholder:opacity-60 no-drag w-36 ${
                      !data.useCustomTheme ? (isDark ? 'text-neutral-300' : 'text-slate-600') : ''
                    }`
                  : 'absolute inset-0 w-full h-full opacity-0 cursor-text z-10 no-drag'
              }
            />
          )}
        </div>
      )}
    </div>
  );
};
