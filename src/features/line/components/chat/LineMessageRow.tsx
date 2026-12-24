import React from 'react';
import { LineChatData, LineChatMessage } from '../../../../types';
import { DEFAULT_AVATAR } from '../../../../data/defaultTemplates';
import { renderIosEmojis, renderChatFormattedTextWithAppleEmojis } from '../../../../utils/emojiUtils';
import { ChatBubbleShiftControls } from '../../../../components/ChatBubbleShiftControls';
import {
  ChatDocumentCard,
  ChatGifVideoCard,
  ChatLocationCard,
  ChatReactionBadge,
  ChatSimpleVoiceCard,
  ChatTypingBubble,
  ChatViewOnceCard,
} from '../../../../components/ChatRichAttachments';
import { triggerImageFilePicker, stopCanvasDrag } from '../../../../components/InlinePreviewControls';

const isImageLink = (text?: string) => {
  if (!text) return false;
  const t = text.trim().toLowerCase();
  return (
    t.startsWith('http://') ||
    t.startsWith('https://') ||
    t.startsWith('data:image') ||
    t.startsWith('blob:') ||
    t.endsWith('.png') ||
    t.endsWith('.jpg') ||
    t.endsWith('.jpeg') ||
    t.endsWith('.webp') ||
    t.endsWith('.gif') ||
    t.includes('images.unsplash.com') ||
    t.includes('unsplash.com')
  );
};

const isSameLineSender = (
  a: LineChatMessage | null,
  b: LineChatMessage | null,
  isGroupChat: boolean
): boolean => {
  if (!a || !b) return false;
  const aSys = (a.type || '') === 'date_divider' || (a.type || '') === 'system' || a.sender === 'system';
  const bSys = (b.type || '') === 'date_divider' || (b.type || '') === 'system' || b.sender === 'system';
  if (aSys || bSys) return false;
  if (a.sender !== b.sender) return false;
  if (a.sender === 'outgoing' || !isGroupChat) return true;
  const aKey = (a.senderName || '').trim().toLowerCase() || '__default__';
  const bKey = (b.senderName || '').trim().toLowerCase() || '__default__';
  return aKey === bKey;
};

interface LineMessageRowProps {
  msg: LineChatMessage;
  index: number;
  messages: LineChatMessage[];
  data: LineChatData;
  isId: boolean;
  isDarkCanvas: boolean;
  activeSenderBg: string;
  activeReceiverBg: string;
  activeSenderText: string;
  activeReceiverText: string;
  effectiveTimestampColor: string;
  effectiveReadStatusColor: string;
  editingId: string | null;
  editingText: string;
  editingTimeId: string | null;
  hasActiveMenu: boolean;
  activeBubbleIndex: number | null;
  setEditingText: (val: string) => void;
  onStartEditing: (msgId: string, currentText: string) => void;
  onSaveEditing: (msgId: string) => void;
  onMoveMessageUp: (index: number) => void;
  onMoveMessageDown: (index: number) => void;
  onToggleMessageSide: (index: number) => void;
  onDeleteMessage: (index: number) => void;
  onChange?: (updated: LineChatData) => void;
  renderInteractiveTimestamp: (
    msg: LineChatMessage,
    index: number,
    isOutgoingMsg: boolean,
    customColor?: string,
    extraClasses?: string
  ) => React.ReactNode;
  getBubbleMenuTriggerProps: (msgId: string, msgIndex: number) => Record<string, any>;
  scheduleSingleClickEdit: (msgId: string, text: string, index: number) => void;
  dragHandlers: {
    setActiveBubbleIndex: (idx: number | null) => void;
    handleDragStart: (idx: number, e: React.DragEvent<HTMLDivElement>) => void;
    handleDragOver: (idx: number, e: React.DragEvent<HTMLDivElement>) => void;
    handleDrop: (idx: number, e: React.DragEvent<HTMLDivElement>) => void;
    handleDragEnd: () => void;
    handleTouchStart: (idx: number, e: React.TouchEvent<HTMLDivElement>) => void;
    handleTouchMove: (idx: number, e: React.TouchEvent<HTMLDivElement>) => void;
    handleTouchEnd: () => void;
    getTouchSlideStyle: (idx: number) => React.CSSProperties | undefined;
    getDropIndicatorClass: (idx: number) => string;
  };
}

export const LineMessageRow: React.FC<LineMessageRowProps> = ({
  msg,
  index,
  messages,
  data,
  isId,
  isDarkCanvas,
  activeSenderBg,
  activeReceiverBg,
  activeSenderText,
  activeReceiverText,
  effectiveTimestampColor,
  effectiveReadStatusColor,
  editingId,
  editingText,
  editingTimeId,
  hasActiveMenu,
  activeBubbleIndex,
  setEditingText,
  onStartEditing,
  onSaveEditing,
  onMoveMessageUp,
  onMoveMessageDown,
  onToggleMessageSide,
  onDeleteMessage,
  onChange,
  renderInteractiveTimestamp,
  getBubbleMenuTriggerProps,
  scheduleSingleClickEdit,
  dragHandlers,
}) => {
  const {
    contactName = '',
    contactAvatar = '',
    readTextLabel = 'read',
    showReadStatus = true,
    sameSenderGap = 14,
    differentSenderGap = 18,
    bubbleRoundness = 18,
    imageSize = 240,
    messageTextSize = 14.5,
    bubbleMaxWidth = 82,
    showAvatarOnEveryMessage = true,
    isGroupChat = false,
    groupSenderNameMode = 'auto',
  } = data;

  const isOutgoing = msg.sender === 'outgoing';
  const msgType = msg.type || (msg.stickerUrl ? 'sticker' : msg.imageUrl ? 'image' : 'text');

  const isCallMsg =
    msgType === 'voice_call' ||
    msgType === 'video_call' ||
    msgType === 'missed_voice_call' ||
    msgType === 'missed_video_call';
  const isVideoCall = msgType === 'video_call' || msgType === 'missed_video_call';

  const isImgMsg = msgType === 'image';
  const resolvedImgSrc = msg.imageUrl || (isImageLink(msg.text) ? msg.text : '');
  const hasValidCaption = Boolean(
    msg.text &&
    msg.text.trim() !== '' &&
    msg.text.trim() !== msg.imageUrl?.trim() &&
    !isImageLink(msg.text)
  );

  const prevMsg = index > 0 ? messages[index - 1] : null;
  const isPrevSameSender = isSameLineSender(prevMsg, msg, isGroupChat);

  const currentMsgTime = (msg.time || '').trim().replace(/:/g, '.');
  const prevMsgTime = prevMsg ? (prevMsg.time || '').trim().replace(/:/g, '.') : null;

  const isContinuationSameMinute = Boolean(
    isPrevSameSender &&
    currentMsgTime === prevMsgTime
  );

  const shouldShowTail = !isContinuationSameMinute;
  const shouldShowAvatar = showAvatarOnEveryMessage !== false && !isContinuationSameMinute;

  const resolvedMemberAvatar = (() => {
    if (msg.senderAvatar && msg.senderAvatar.trim() !== '') return msg.senderAvatar.trim();
    if (isGroupChat && msg.senderName && msg.senderName.trim() !== '') {
      const targetName = msg.senderName.trim().toLowerCase();
      const match = messages.find(
        (m) =>
          m.sender === 'incoming' &&
          m.senderName?.trim().toLowerCase() === targetName &&
          m.senderAvatar &&
          m.senderAvatar.trim() !== ''
      );
      if (match?.senderAvatar) return match.senderAvatar.trim();
    }
    return (contactAvatar && contactAvatar.trim() !== '') ? contactAvatar.trim() : DEFAULT_AVATAR;
  })();

  const resolvedSenderNameMode = msg.senderNameMode || 'inherit';
  const showGroupSenderName = (() => {
    if (isOutgoing) return false;
    if (resolvedSenderNameMode === 'off') return false;
    if (!isGroupChat) return Boolean(msg.senderName && !isPrevSameSender);
    if (resolvedSenderNameMode === 'on') return Boolean(msg.senderName || contactName);
    if (groupSenderNameMode === 'off') return false;
    if (groupSenderNameMode === 'on') return Boolean(msg.senderName || contactName);
    return !isPrevSameSender && Boolean(msg.senderName || contactName);
  })();

  const effectiveSameSenderGap = sameSenderGap !== undefined ? sameSenderGap : 14;
  const effectiveDiffSenderGap = differentSenderGap !== undefined ? differentSenderGap : 18;
  const marginTopVal =
    index === 0
      ? 0
      : isContinuationSameMinute
      ? (sameSenderGap !== undefined ? Math.max(3, Math.min(sameSenderGap, 6)) : 5)
      : isPrevSameSender
      ? effectiveSameSenderGap
      : effectiveDiffSenderGap;

  const R = bubbleRoundness || 18;
  const borderRadiusStyles: React.CSSProperties = {
    borderRadius: `${R}px`,
  };

  const isSystemMsg = msgType === 'date_divider' || msgType === 'system' || msg.sender === 'system';
  const targetMsgId = msg.id || String(index);

  const defaultCallLabel =
    msgType === 'missed_voice_call' || msgType === 'voice_call'
      ? (isId ? 'Panggilan Tak Terjawab' : 'Missed Call')
      : msgType === 'missed_video_call'
      ? (isId ? 'Panggilan Video Tak Terjawab' : 'Missed Video Call')
      : isVideoCall
      ? (isId ? 'Panggilan Video' : 'Video Call')
      : (isId ? 'Panggilan Tak Terjawab' : 'Missed Call');

  if (isSystemMsg) {
    return (
      <div
        data-chat-msg-idx={index}
        {...getBubbleMenuTriggerProps(targetMsgId, index)}
        style={{ marginTop: index === 0 ? undefined : `${marginTopVal}px` }}
        className="flex justify-center w-full my-1.5 cursor-pointer"
      >
        {editingId === targetMsgId ? (
          <input
            autoFocus
            type="text"
            value={editingText}
            onChange={(e) => setEditingText(e.target.value)}
            onBlur={() => onSaveEditing(targetMsgId)}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => {
              if (e.key === 'Enter') onSaveEditing(targetMsgId);
            }}
            className="px-3 py-1 rounded-full bg-white text-slate-900 text-[11px] font-medium border border-purple-500 outline-none text-center"
          />
        ) : (
          <span
            onClick={(e) => {
              if (!onChange || editingId !== null || editingTimeId !== null || hasActiveMenu) return;
              e.stopPropagation();
              scheduleSingleClickEdit(targetMsgId, msg.text || (isId ? 'Hari ini' : 'Today'), index);
            }}
            className="px-3 py-0.5 rounded-full text-[11px] font-medium bg-black/25 text-white/95 backdrop-blur-xs select-none"
          >
            {renderIosEmojis(msg.text || (isId ? 'Hari ini' : 'Today'))}
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      data-chat-msg-idx={index}
      draggable={editingId === null && editingTimeId === null}
      onDragStart={(e) => dragHandlers.handleDragStart(index, e)}
      onDragOver={(e) => dragHandlers.handleDragOver(index, e)}
      onDrop={(e) => dragHandlers.handleDrop(index, e)}
      onDragEnd={dragHandlers.handleDragEnd}
      onTouchStart={(e) => dragHandlers.handleTouchStart(index, e)}
      onTouchMove={(e) => dragHandlers.handleTouchMove(index, e)}
      onTouchEnd={dragHandlers.handleTouchEnd}
      onClick={(e) => {
        e.stopPropagation();
      }}
      style={{
        marginTop: index === 0 ? undefined : `${marginTopVal}px`,
        ...(dragHandlers.getTouchSlideStyle(index) || {}),
      }}
      className={`flex w-full transition-all ${isOutgoing ? 'justify-end' : 'justify-start'} ${dragHandlers.getDropIndicatorClass(index)}`}
    >
      {/* INCOMING MESSAGE CONTAINER WITH AVATAR */}
      {!isOutgoing && (
        <div style={{ maxWidth: `${bubbleMaxWidth}%` }} className="flex items-start gap-3">
          {shouldShowAvatar ? (
            <div
              onPointerDown={onChange ? stopCanvasDrag : undefined}
              onMouseDown={onChange ? stopCanvasDrag : undefined}
              onClick={(e) => {
                if (!onChange) return;
                e.stopPropagation();
                triggerImageFilePicker((url) => {
                  if (isGroupChat) {
                    const targetSender = (msg.senderName || '').trim().toLowerCase();
                    const updated = messages.map((m, mIdx) => {
                      if (mIdx === index) return { ...m, senderAvatar: url };
                      if (targetSender && m.sender === 'incoming' && (m.senderName || '').trim().toLowerCase() === targetSender) {
                        return { ...m, senderAvatar: url };
                      }
                      return m;
                    });
                    onChange({ ...data, messages: updated });
                  } else if (msg.senderAvatar && msg.senderAvatar.trim() !== '') {
                    const updated = messages.map((m, mIdx) =>
                      mIdx === index ? { ...m, senderAvatar: url } : m
                    );
                    onChange({ ...data, messages: updated });
                  } else {
                    onChange({ ...data, contactAvatar: url });
                  }
                });
              }}
              title={onChange ? (isId ? 'Klik untuk ganti foto profil' : 'Click to change profile photo') : undefined}
              className={`w-8 h-8 rounded-full overflow-hidden bg-slate-200 shrink-0 shadow-xs mt-0.5 select-none ${
                onChange ? 'no-drag cursor-pointer hover:opacity-85 transition-opacity' : ''
              }`}
            >
              <img src={resolvedMemberAvatar} alt="avatar" className="w-full h-full object-cover" />
            </div>
          ) : (
            <div className="w-8 shrink-0 select-none pointer-events-none" />
          )}

          <div className="flex flex-col items-start min-w-0 max-w-full">
            {showGroupSenderName && (
              <span
                style={{
                  color: msg.senderColor
                    ? msg.senderColor
                    : isDarkCanvas
                    ? 'rgba(241, 245, 249, 0.9)'
                    : 'rgba(15, 23, 42, 0.85)',
                }}
                className="text-[11px] font-semibold mb-1 pl-0.5 leading-tight"
              >
                {renderIosEmojis(msg.senderName || contactName || (isId ? 'Anggota' : 'Member'))}
              </span>
            )}

            <div
              {...getBubbleMenuTriggerProps(targetMsgId, index)}
              className="flex flex-col items-start relative group cursor-pointer max-w-full"
            >
              <ChatBubbleShiftControls
                isOutgoing={false}
                canMoveUp={index > 0}
                canMoveDown={index < messages.length - 1}
                onMoveUp={() => onMoveMessageUp(index)}
                onMoveDown={() => onMoveMessageDown(index)}
                onToggleSide={() => onToggleMessageSide(index)}
                onEdit={
                  !msg.isRecalled && msgType !== 'recalled' && msgType !== 'sticker'
                    ? () => onStartEditing(targetMsgId, msg.text || '')
                    : undefined
                }
                onDelete={() => onDeleteMessage(index)}
                position={index === 0 ? 'bottom' : 'top'}
                isSelected={
                  activeBubbleIndex === index &&
                  !hasActiveMenu &&
                  editingId !== targetMsgId &&
                  editingTimeId !== targetMsgId
                }
                theme={isDarkCanvas ? 'dark' : 'light'}
                language={isId ? 'id' : 'en'}
                platform="line"
              />
              {msg.showReplyQuote && msg.replyToText && (
                <div className="mb-1 px-2.5 py-1 rounded-xl text-[11px] leading-tight border-l-2 border-purple-500 bg-black/15 text-white max-w-[240px]">
                  {msg.replyToSender && (
                    <div className="font-semibold text-[10px] opacity-85 truncate">{renderIosEmojis(msg.replyToSender)}</div>
                  )}
                  <div className="truncate opacity-90">{renderIosEmojis(msg.replyToText)}</div>
                </div>
              )}
              <div className="flex items-end space-x-1.5 max-w-full">
                {msgType === 'typing' ? (
                  <ChatTypingBubble
                    bgColor={msg.bubbleColorOverride || activeReceiverBg}
                    dotColor={msg.textColorOverride || activeReceiverText}
                    isDark={isDarkCanvas}
                  />
                ) : msgType === 'gif' ? (
                  <ChatGifVideoCard
                    imageUrl={msg.imageUrl}
                    caption={msg.text}
                    bgColor={msg.bubbleColorOverride || activeReceiverBg}
                    textColor={msg.textColorOverride || activeReceiverText}
                    isDark={isDarkCanvas}
                  />
                ) : msgType === 'voice_note' ? (
                  <ChatSimpleVoiceCard
                    duration={msg.voiceDuration || '0:12'}
                    bgColor={msg.bubbleColorOverride || activeReceiverBg}
                    textColor={msg.textColorOverride || activeReceiverText}
                    isOutgoing={false}
                    isDark={isDarkCanvas}
                  />
                ) : msgType === 'view_once' ? (
                  <ChatViewOnceCard
                    label={msg.text || (msg.viewOnceOpened ? (isId ? 'Dibuka' : 'Opened') : (isId ? 'Foto' : 'Photo'))}
                    opened={Boolean(msg.viewOnceOpened)}
                    bgColor={msg.bubbleColorOverride || activeReceiverBg}
                    textColor={msg.textColorOverride || activeReceiverText}
                    isDark={isDarkCanvas}
                  />
                ) : msgType === 'document' ? (
                  <ChatDocumentCard
                    fileName={msg.fileName}
                    fileSize={msg.fileSize}
                    fileExtension={msg.fileExtension}
                    caption={msg.text}
                    bgColor={msg.bubbleColorOverride || activeReceiverBg}
                    textColor={msg.textColorOverride || activeReceiverText}
                    isDark={isDarkCanvas}
                  />
                ) : msgType === 'location' ? (
                  <ChatLocationCard
                    locationName={msg.locationName}
                    locationAddress={msg.locationAddress}
                    locationType={msg.locationType}
                    locationUntil={msg.locationUntil}
                    locationAvatar={msg.locationAvatar || contactAvatar}
                    sharerName={msg.senderName || contactName || (isId ? 'Pengguna' : 'User')}
                    bgColor={msg.bubbleColorOverride || activeReceiverBg}
                    textColor={msg.textColorOverride || activeReceiverText}
                    isOutgoing={false}
                    isDark={isDarkCanvas}
                  />
                ) : msg.isRecalled || msgType === 'recalled' ? (
                  <div
                    style={{
                      backgroundColor: msg.bubbleColorOverride || activeReceiverBg,
                      color: msg.textColorOverride || activeReceiverText,
                      fontSize: `${Math.max(11, messageTextSize - 1.5)}px`,
                      ...borderRadiusStyles,
                    }}
                    className="relative px-3.5 py-2 shadow-2xs max-w-full break-words leading-snug font-sans italic opacity-75 flex items-center gap-1.5 select-none"
                  >
                    <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 opacity-70">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
                    </svg>
                    <span>{msg.text || (isId ? 'Pesan telah dibatalkan' : 'Unsent a message')}</span>
                  </div>
                ) : msgType === 'sticker' ? (
                  (() => {
                    const stickerSrc = (msg.stickerUrl || msg.imageUrl || msg.text || '').trim();
                    return stickerSrc ? (
                      <div className="p-0 select-none">
                        <img
                          src={stickerSrc}
                          alt="LINE Sticker"
                          className="w-28 h-28 aspect-square object-contain drop-shadow-xs select-none pointer-events-none"
                        />
                      </div>
                    ) : null;
                  })()
                ) : isCallMsg ? (
                  <div
                    style={{
                      backgroundColor: msg.bubbleColorOverride || activeReceiverBg,
                      color: msg.textColorOverride || activeReceiverText,
                      ...borderRadiusStyles,
                    }}
                    className="relative w-[96px] h-[96px] p-2.5 flex flex-col items-center justify-center text-center shadow-2xs break-words shrink-0"
                  >
                    {shouldShowTail && (
                      <svg className="absolute -left-[11px] top-[1px] w-[20px] h-[18px] pointer-events-none z-10" viewBox="0 0 20 18" fill="none">
                        <path
                          d="M 20 4.5 C 14 4.5, 8 3.2, 0.8 1 C 1.2 5.5, 6 12, 20 15 Z"
                          fill={msg.bubbleColorOverride || activeReceiverBg}
                        />
                      </svg>
                    )}

                    <div className="mb-1.5 shrink-0 flex items-center justify-center">
                      {isVideoCall ? (
                        <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                          <path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z" />
                        </svg>
                      ) : (
                        <svg className="w-6 h-6 fill-current transform -rotate-12" viewBox="0 0 24 24">
                          <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 0 0-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z" />
                        </svg>
                      )}
                    </div>

                    {editingId === targetMsgId ? (
                      <input
                        autoFocus
                        type="text"
                        value={editingText}
                        onChange={(e) => setEditingText(e.target.value)}
                        onBlur={() => onSaveEditing(targetMsgId)}
                        onClick={(e) => e.stopPropagation()}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            onSaveEditing(targetMsgId);
                          }
                        }}
                        className="w-full text-center bg-transparent border-b border-dashed border-current text-[11px] font-semibold focus:outline-none p-0"
                      />
                    ) : (
                      <span
                        onClick={(e) => {
                          if (!onChange || editingId !== null || editingTimeId !== null || hasActiveMenu) return;
                          e.stopPropagation();
                          scheduleSingleClickEdit(targetMsgId, msg.text || defaultCallLabel, index);
                        }}
                        className="text-[11.5px] font-semibold leading-tight line-clamp-2 cursor-pointer hover:opacity-85 select-none"
                      >
                        {msg.text || defaultCallLabel}
                      </span>
                    )}
                  </div>
                ) : isImgMsg ? (() => {
                  const resolvedLinePhotoSize = Math.max(100, Math.min(300, msg.imageSize ?? imageSize ?? 240));
                  return (
                    <div
                      style={{ width: `${resolvedLinePhotoSize}px`, maxWidth: '100%' }}
                      className="flex flex-col items-start gap-1.5"
                    >
                      {resolvedImgSrc && resolvedImgSrc.trim() !== '' ? (
                        <div
                          style={{ ...borderRadiusStyles, width: `${resolvedLinePhotoSize}px`, maxWidth: '100%' }}
                          className={`overflow-hidden shadow-2xs ${!hasValidCaption && editingId !== targetMsgId ? 'cursor-pointer' : ''}`}
                          onDoubleClick={(e) => {
                            e.stopPropagation();
                            if (!hasValidCaption && editingId !== targetMsgId) {
                              onStartEditing(targetMsgId, '');
                            }
                          }}
                        >
                          <img
                            src={resolvedImgSrc.trim()}
                            alt="attachment"
                            style={{ maxHeight: `${Math.round(resolvedLinePhotoSize * 1.35)}px` }}
                            className="w-full object-cover block select-none"
                          />
                        </div>
                      ) : null}

                      {(hasValidCaption || editingId === targetMsgId) && (
                        <div
                          style={{
                            backgroundColor: msg.bubbleColorOverride || activeReceiverBg,
                            color: msg.textColorOverride || activeReceiverText,
                            fontSize: `${messageTextSize}px`,
                            ...borderRadiusStyles,
                          }}
                          className="px-3.5 py-2 shadow-2xs w-fit max-w-full break-words leading-snug font-sans relative"
                        >
                          {editingId === targetMsgId ? (
                            <textarea
                              autoFocus
                              rows={1}
                              value={editingText}
                              onChange={(e) => setEditingText(e.target.value)}
                              onBlur={() => onSaveEditing(targetMsgId)}
                              onClick={(e) => e.stopPropagation()}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' && !e.shiftKey) {
                                  e.preventDefault();
                                  onSaveEditing(targetMsgId);
                                }
                              }}
                              placeholder={isId ? 'Tambah keterangan...' : 'Add caption...'}
                              style={{ fontSize: `${messageTextSize}px` }}
                              className="w-full bg-transparent border-b border-dashed border-slate-400 focus:outline-none p-0 resize-none"
                            />
                          ) : (
                            <span
                              onClick={(e) => {
                                if (!onChange || editingId !== null || editingTimeId !== null || hasActiveMenu) return;
                                e.stopPropagation();
                                scheduleSingleClickEdit(targetMsgId, msg.text || '', index);
                              }}
                              className="cursor-pointer hover:opacity-90 transition-opacity block leading-snug"
                            >
                              {renderChatFormattedTextWithAppleEmojis(msg.text || '')}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })() : (
                  <div
                    style={{
                      backgroundColor: msg.bubbleColorOverride || activeReceiverBg,
                      color: msg.textColorOverride || activeReceiverText,
                      fontSize: `${messageTextSize}px`,
                      ...borderRadiusStyles,
                    }}
                    className="relative px-3.5 py-2 shadow-2xs max-w-full break-words leading-snug font-sans"
                  >
                    {shouldShowTail && (
                      <svg className="absolute -left-[11px] top-[1px] w-[20px] h-[18px] pointer-events-none z-10" viewBox="0 0 20 18" fill="none">
                        <path
                          d="M 20 4.5 C 14 4.5, 8 3.2, 0.8 1 C 1.2 5.5, 6 12, 20 15 Z"
                          fill={msg.bubbleColorOverride || activeReceiverBg}
                        />
                      </svg>
                    )}

                    {editingId === targetMsgId ? (
                      <textarea
                        autoFocus
                        rows={1}
                        value={editingText}
                        onChange={(e) => setEditingText(e.target.value)}
                        onBlur={() => onSaveEditing(targetMsgId)}
                        onClick={(e) => e.stopPropagation()}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            onSaveEditing(targetMsgId);
                          }
                        }}
                        placeholder={isId ? 'Kirim pesan' : 'Send a message'}
                        style={{ fontSize: `${messageTextSize}px` }}
                        className="w-full bg-transparent border-b border-dashed border-slate-400 focus:outline-none p-0 resize-none"
                      />
                    ) : (
                      <span
                        onClick={(e) => {
                          if (!onChange || editingId !== null || editingTimeId !== null || hasActiveMenu) return;
                          e.stopPropagation();
                          scheduleSingleClickEdit(targetMsgId, msg.text || '', index);
                        }}
                        className="cursor-pointer hover:opacity-90 transition-opacity block leading-snug"
                      >
                        {renderChatFormattedTextWithAppleEmojis(msg.text?.trim() ? msg.text : (isId ? 'Kirim pesan' : 'Send a message'))}
                      </span>
                    )}
                  </div>
                )}

                <div className="shrink-0 mb-0.5 select-none pointer-events-auto leading-tight text-[10px]">
                  {renderInteractiveTimestamp(msg, index, false, effectiveTimestampColor, 'text-[10px]')}
                </div>
              </div>
              {msg.reactionEmoji && (
                <ChatReactionBadge
                  emoji={msg.reactionEmoji}
                  isOutgoing={false}
                  isDark={isDarkCanvas}
                  onClick={
                    onChange
                      ? (e) => {
                          e.stopPropagation();
                          const updated = messages.map((m, idx) =>
                            idx === index ? { ...m, reactionEmoji: undefined } : m
                          );
                          onChange({ ...data, messages: updated });
                        }
                      : undefined
                  }
                  title={isId ? 'Klik untuk hapus reaksi' : 'Click to remove reaction'}
                />
              )}
            </div>
          </div>
        </div>
      )}

      {/* OUTGOING MESSAGE CONTAINER (RIGHT ALIGNED) */}
      {isOutgoing && (
        <div
          {...getBubbleMenuTriggerProps(targetMsgId, index)}
          style={{ maxWidth: `${bubbleMaxWidth}%` }}
          className="flex flex-col items-end relative group cursor-pointer"
        >
          <ChatBubbleShiftControls
            isOutgoing={true}
            canMoveUp={index > 0}
            canMoveDown={index < messages.length - 1}
            onMoveUp={() => onMoveMessageUp(index)}
            onMoveDown={() => onMoveMessageDown(index)}
            onToggleSide={() => onToggleMessageSide(index)}
            onEdit={
              !msg.isRecalled && msgType !== 'recalled' && msgType !== 'sticker'
                ? () => onStartEditing(targetMsgId, msg.text || '')
                : undefined
            }
            onDelete={() => onDeleteMessage(index)}
            position={index === 0 ? 'bottom' : 'top'}
            isSelected={
              activeBubbleIndex === index &&
              !hasActiveMenu &&
              editingId !== targetMsgId &&
              editingTimeId !== targetMsgId
            }
            theme={isDarkCanvas ? 'dark' : 'light'}
            language={isId ? 'id' : 'en'}
            platform="line"
          />
          {msg.showReplyQuote && msg.replyToText && (
            <div className="mb-1 px-2.5 py-1 rounded-xl text-[11px] leading-tight border-r-2 border-purple-500 bg-black/15 text-white max-w-[240px] text-right">
              {msg.replyToSender && (
                <div className="font-semibold text-[10px] opacity-85 truncate">{renderIosEmojis(msg.replyToSender)}</div>
              )}
              <div className="truncate opacity-90">{renderIosEmojis(msg.replyToText)}</div>
            </div>
          )}
          <div className="flex items-end justify-end space-x-1.5 max-w-full">
            <div className="flex flex-col items-end shrink-0 mb-0.5 text-right select-none text-[10px]">
              {showReadStatus !== false && msg.isRead !== false && (
                <span
                  style={{ color: effectiveReadStatusColor }}
                  className="text-[10px] font-semibold leading-tight select-none opacity-95 drop-shadow-[0_1px_1px_rgba(0,0,0,0.18)]"
                >
                  {msg.readText || readTextLabel || 'read'}
                </span>
              )}
              <div className="pointer-events-auto leading-tight text-[10px]">
                {renderInteractiveTimestamp(msg, index, true, effectiveTimestampColor, 'text-[10px]')}
              </div>
            </div>

            {msgType === 'typing' ? (
              <ChatTypingBubble
                bgColor={msg.bubbleColorOverride || activeSenderBg}
                dotColor={msg.textColorOverride || activeSenderText}
                isDark={isDarkCanvas}
              />
            ) : msgType === 'gif' ? (
              <ChatGifVideoCard
                imageUrl={msg.imageUrl}
                caption={msg.text}
                bgColor={msg.bubbleColorOverride || activeSenderBg}
                textColor={msg.textColorOverride || activeSenderText}
                isDark={isDarkCanvas}
              />
            ) : msgType === 'voice_note' ? (
              <ChatSimpleVoiceCard
                duration={msg.voiceDuration || '0:12'}
                bgColor={msg.bubbleColorOverride || activeSenderBg}
                textColor={msg.textColorOverride || activeSenderText}
                isOutgoing={true}
                isDark={isDarkCanvas}
              />
            ) : msgType === 'view_once' ? (
              <ChatViewOnceCard
                label={msg.text || (msg.viewOnceOpened ? (isId ? 'Dibuka' : 'Opened') : (isId ? 'Foto' : 'Photo'))}
                opened={Boolean(msg.viewOnceOpened)}
                bgColor={msg.bubbleColorOverride || activeSenderBg}
                textColor={msg.textColorOverride || activeSenderText}
                isDark={isDarkCanvas}
              />
            ) : msgType === 'document' ? (
              <ChatDocumentCard
                fileName={msg.fileName}
                fileSize={msg.fileSize}
                fileExtension={msg.fileExtension}
                caption={msg.text}
                bgColor={msg.bubbleColorOverride || activeSenderBg}
                textColor={msg.textColorOverride || activeSenderText}
                isDark={isDarkCanvas}
              />
            ) : msgType === 'location' ? (
              <ChatLocationCard
                locationName={msg.locationName}
                locationAddress={msg.locationAddress}
                locationType={msg.locationType}
                locationUntil={msg.locationUntil}
                locationAvatar={msg.locationAvatar}
                sharerName={isId ? 'Kamu' : 'You'}
                bgColor={msg.bubbleColorOverride || activeSenderBg}
                textColor={msg.textColorOverride || activeSenderText}
                isOutgoing={true}
                isDark={isDarkCanvas}
              />
            ) : msg.isRecalled || msgType === 'recalled' ? (
              <div
                style={{
                  backgroundColor: msg.bubbleColorOverride || activeSenderBg,
                  color: msg.textColorOverride || activeSenderText,
                  fontSize: `${Math.max(11, messageTextSize - 1.5)}px`,
                  ...borderRadiusStyles,
                }}
                className="relative px-3.5 py-2 shadow-2xs max-w-full break-words leading-snug font-sans italic opacity-75 flex items-center gap-1.5 select-none"
              >
                <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 opacity-70">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
                </svg>
                <span>{msg.text || (isId ? 'Anda membatalkan pengiriman pesan' : 'You unsent a message')}</span>
              </div>
            ) : msgType === 'sticker' ? (
              (() => {
                const stickerSrc = (msg.stickerUrl || msg.imageUrl || msg.text || '').trim();
                return stickerSrc ? (
                  <div className="p-0 select-none">
                    <img
                      src={stickerSrc}
                      alt="LINE Sticker"
                      className="w-28 h-28 aspect-square object-contain drop-shadow-xs select-none pointer-events-none"
                    />
                  </div>
                ) : null;
              })()
            ) : isCallMsg ? (
              <div
                style={{
                  backgroundColor: msg.bubbleColorOverride || activeSenderBg,
                  color: msg.textColorOverride || activeSenderText,
                  ...borderRadiusStyles,
                }}
                className="relative w-[96px] h-[96px] p-2.5 flex flex-col items-center justify-center text-center shadow-2xs break-words shrink-0"
              >
                {shouldShowTail && (
                  <svg className="absolute -right-[11px] top-[1px] w-[20px] h-[18px] pointer-events-none z-10" viewBox="0 0 20 18" fill="none">
                    <path
                      d="M 0 4.5 C 6 4.5, 12 3.2, 19.2 1 C 18.8 5.5, 14 12, 0 15 Z"
                      fill={msg.bubbleColorOverride || activeSenderBg}
                    />
                  </svg>
                )}

                <div className="mb-1.5 shrink-0 flex items-center justify-center">
                  {isVideoCall ? (
                    <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                      <path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z" />
                    </svg>
                  ) : (
                    <svg className="w-6 h-6 fill-current transform -rotate-12" viewBox="0 0 24 24">
                      <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 0 0-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z" />
                    </svg>
                  )}
                </div>

                {editingId === targetMsgId ? (
                  <input
                    autoFocus
                    type="text"
                    value={editingText}
                    onChange={(e) => setEditingText(e.target.value)}
                    onBlur={() => onSaveEditing(targetMsgId)}
                    onClick={(e) => e.stopPropagation()}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        onSaveEditing(targetMsgId);
                      }
                    }}
                    className="w-full text-center bg-transparent border-b border-dashed border-current text-[11px] font-semibold focus:outline-none p-0"
                  />
                ) : (
                  <span
                    onClick={(e) => {
                      if (!onChange || editingId !== null || editingTimeId !== null || hasActiveMenu) return;
                      e.stopPropagation();
                      scheduleSingleClickEdit(targetMsgId, msg.text || defaultCallLabel, index);
                    }}
                    className="text-[11.5px] font-semibold leading-tight line-clamp-2 cursor-pointer hover:opacity-85 select-none"
                  >
                    {msg.text || defaultCallLabel}
                  </span>
                )}
              </div>
            ) : isImgMsg ? (() => {
              const resolvedLinePhotoSize = Math.max(100, Math.min(300, msg.imageSize ?? imageSize ?? 240));
              return (
                <div
                  style={{ width: `${resolvedLinePhotoSize}px`, maxWidth: '100%' }}
                  className="flex flex-col items-end gap-1.5"
                >
                  {resolvedImgSrc && resolvedImgSrc.trim() !== '' ? (
                    <div
                      style={{ ...borderRadiusStyles, width: `${resolvedLinePhotoSize}px`, maxWidth: '100%' }}
                      className={`overflow-hidden shadow-2xs ${!hasValidCaption && editingId !== targetMsgId ? 'cursor-pointer' : ''}`}
                      onDoubleClick={(e) => {
                        e.stopPropagation();
                        if (!hasValidCaption && editingId !== targetMsgId) {
                          onStartEditing(targetMsgId, '');
                        }
                      }}
                    >
                      <img
                        src={resolvedImgSrc.trim()}
                        alt="attachment"
                        style={{ maxHeight: `${Math.round(resolvedLinePhotoSize * 1.35)}px` }}
                        className="w-full object-cover block select-none"
                      />
                    </div>
                  ) : null}

                  {(hasValidCaption || editingId === targetMsgId) && (
                    <div
                      style={{
                        backgroundColor: msg.bubbleColorOverride || activeSenderBg,
                        color: msg.textColorOverride || activeSenderText,
                        fontSize: `${messageTextSize}px`,
                        ...borderRadiusStyles,
                      }}
                      className="px-3.5 py-2 shadow-2xs w-fit max-w-full break-words leading-snug font-sans relative text-left"
                    >
                      {editingId === targetMsgId ? (
                        <textarea
                          autoFocus
                          rows={1}
                          value={editingText}
                          onChange={(e) => setEditingText(e.target.value)}
                          onBlur={() => onSaveEditing(targetMsgId)}
                          onClick={(e) => e.stopPropagation()}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' && !e.shiftKey) {
                              e.preventDefault();
                              onSaveEditing(targetMsgId);
                            }
                          }}
                          placeholder={isId ? 'Tambah keterangan...' : 'Add caption...'}
                          style={{ fontSize: `${messageTextSize}px` }}
                          className="w-full bg-transparent border-b border-dashed border-slate-900 focus:outline-none p-0 resize-none text-black"
                        />
                      ) : (
                        <span
                          onClick={(e) => {
                            if (!onChange || editingId !== null || editingTimeId !== null || hasActiveMenu) return;
                            e.stopPropagation();
                            scheduleSingleClickEdit(targetMsgId, msg.text || '', index);
                          }}
                          className="cursor-pointer hover:opacity-90 transition-opacity block leading-snug"
                        >
                          {renderChatFormattedTextWithAppleEmojis(msg.text || '')}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              );
            })() : (
              <div
                style={{
                  backgroundColor: msg.bubbleColorOverride || activeSenderBg,
                  color: msg.textColorOverride || activeSenderText,
                  fontSize: `${messageTextSize}px`,
                  ...borderRadiusStyles,
                }}
                className="relative px-3.5 py-2 shadow-2xs max-w-full break-words leading-snug font-sans"
              >
                {shouldShowTail && (
                  <svg className="absolute -right-[11px] top-[1px] w-[20px] h-[18px] pointer-events-none z-10" viewBox="0 0 20 18" fill="none">
                    <path
                      d="M 0 4.5 C 6 4.5, 12 3.2, 19.2 1 C 18.8 5.5, 14 12, 0 15 Z"
                      fill={msg.bubbleColorOverride || activeSenderBg}
                    />
                  </svg>
                )}

                {editingId === targetMsgId ? (
                  <textarea
                    autoFocus
                    rows={1}
                    value={editingText}
                    onChange={(e) => setEditingText(e.target.value)}
                    onBlur={() => onSaveEditing(targetMsgId)}
                    onClick={(e) => e.stopPropagation()}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        onSaveEditing(targetMsgId);
                      }
                    }}
                    placeholder={isId ? 'Kirim pesan' : 'Send a message'}
                    style={{ fontSize: `${messageTextSize}px` }}
                    className="w-full bg-transparent border-b border-dashed border-slate-900 focus:outline-none p-0 resize-none text-black"
                  />
                ) : (
                  <span
                    onClick={(e) => {
                      if (!onChange || editingId !== null || editingTimeId !== null || hasActiveMenu) return;
                      e.stopPropagation();
                      scheduleSingleClickEdit(targetMsgId, msg.text || '', index);
                    }}
                    className="cursor-pointer hover:opacity-90 transition-opacity block leading-snug"
                  >
                    {renderChatFormattedTextWithAppleEmojis(msg.text?.trim() ? msg.text : (isId ? 'Kirim pesan' : 'Send a message'))}
                  </span>
                )}
              </div>
            )}
          </div>
          {msg.reactionEmoji && (
            <ChatReactionBadge
              emoji={msg.reactionEmoji}
              isOutgoing={true}
              isDark={isDarkCanvas}
              onClick={
                onChange
                  ? (e) => {
                      e.stopPropagation();
                      const updated = messages.map((m, idx) =>
                        idx === index ? { ...m, reactionEmoji: undefined } : m
                      );
                      onChange({ ...data, messages: updated });
                    }
                  : undefined
              }
              title={isId ? 'Klik untuk hapus reaksi' : 'Click to remove reaction'}
            />
          )}
        </div>
      )}
    </div>
  );
};
