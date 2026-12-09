import React from 'react';
import { Check, Pin } from 'lucide-react';
import { WhatsAppChatListItem } from '../../../../types';
import { renderEmojiText } from '../../../../utils/emojiUtils';
import { ChatListPalette, getSlotPlaceholder } from './chatListHelpers';
import {
  DefaultChatAvatar,
  FilledBellOffIcon,
  WhatsAppTicks,
} from './WhatsAppChatListIcons';

interface Props {
  chat: WhatsAppChatListItem;
  originalIdx: number;
  isId: boolean;
  isPip: boolean;
  selectMode: boolean;
  isSelectedForBulk: boolean;
  isDragged: boolean;
  isDragTarget: boolean;
  canEdit: boolean;
  palette: ChatListPalette;
  onDragStart: () => void;
  onDragOver: (e: React.DragEvent) => void;
  onDragLeave: () => void;
  onDrop: (e: React.DragEvent) => void;
  onDragEnd: () => void;
  onClick: () => void;
}

export const WhatsAppChatListRow: React.FC<Props> = ({
  chat,
  originalIdx,
  isId,
  isPip,
  selectMode,
  isSelectedForBulk,
  isDragged,
  isDragTarget,
  canEdit,
  palette,
  onDragStart,
  onDragOver,
  onDragLeave,
  onDrop,
  onDragEnd,
  onClick,
}) => {
  const ph = getSlotPlaceholder(originalIdx, chat.isGroup, isId);
  const displayName = chat.name?.trim() || ph.name;
  const displayMsg = chat.lastMessage?.trim() || ph.lastMessage;
  const displaySender = chat.lastSenderName?.trim() || ph.lastSenderName || '';
  const displayTime = (chat.timestamp ?? chat.time)?.trim() || ph.timestamp;

  const unreadCountVal = chat.unreadCount ?? 0;
  const isUnread = unreadCountVal > 0;
  const effectiveStatus =
    chat.messageStatus ?? (chat.isRead ? 'read' : undefined);
  const effectiveIncoming =
    chat.isIncoming ?? (!effectiveStatus || effectiveStatus === 'none');

  return (
    <div
      draggable={!isPip && !selectMode && canEdit}
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
      onDragEnd={onDragEnd}
      onClick={onClick}
      style={{
        borderTop: isDragTarget ? `2px solid ${palette.accentColor}` : undefined,
      }}
      className={`group relative flex items-center gap-3 px-4 py-[10px] transition-colors cursor-pointer select-none ${
        isDragged ? 'opacity-45' : 'opacity-100'
      }`}
    >
      {selectMode && (
        <div
          data-html2canvas-ignore="true"
          style={{
            backgroundColor: isSelectedForBulk ? palette.accentColor : 'transparent',
            borderColor: isSelectedForBulk ? palette.accentColor : palette.secondaryText,
            color: palette.badgeText,
          }}
          className="w-5 h-5 rounded-full border flex items-center justify-center shrink-0 transition-colors"
        >
          {isSelectedForBulk && <Check className="w-3.5 h-3.5 stroke-[3]" />}
        </div>
      )}

      <DefaultChatAvatar
        avatar={chat.avatar}
        name={displayName}
        isGroup={chat.isGroup}
        isLightPalette={palette.isLight}
        hasStatus={chat.hasStatus}
        statusCount={chat.statusCount}
      />

      <div className="flex-1 min-w-0 flex flex-col justify-center">
        <div className="flex items-baseline justify-between gap-2">
          <span
            className="text-[16px] font-semibold leading-[1.25] truncate"
            style={{ color: palette.primaryText }}
          >
            {renderEmojiText(displayName)}
          </span>
          <span
            className="text-[12px] leading-none tabular-nums shrink-0"
            style={{
              color: isUnread ? palette.accentColor : palette.timestampText,
              fontWeight: isUnread ? 600 : 400,
            }}
          >
            {displayTime}
          </span>
        </div>

        <div className="flex items-start justify-between gap-2 mt-[3px]">
          <div className="flex-1 min-w-0 flex items-start gap-1 text-[14px] leading-[1.3]">
            {chat.isTyping ? (
              <span
                className="font-medium truncate"
                style={{ color: palette.accentColor }}
              >
                {isId ? 'mengetik...' : 'typing...'}
              </span>
            ) : (
              <>
                {!effectiveIncoming && effectiveStatus && effectiveStatus !== 'none' && (
                  <span className="mt-[2px] shrink-0">
                    <WhatsAppTicks
                      status={effectiveStatus}
                      isIncoming={effectiveIncoming}
                      mutedColor={palette.secondaryText}
                    />
                  </span>
                )}
                <p
                  className="line-clamp-2 break-words"
                  style={{ color: palette.secondaryText }}
                >
                  {chat.isGroup && displaySender ? (
                    <span style={{ color: palette.senderPrefixText }}>
                      {renderEmojiText(displaySender)}:{' '}
                    </span>
                  ) : null}
                  <span>{renderEmojiText(displayMsg)}</span>
                </p>
              </>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0 pt-[2px]">
            {chat.isMuted && (
              <FilledBellOffIcon
                className="w-[15px] h-[15px] shrink-0"
                style={{ color: palette.secondaryText }}
              />
            )}
            {chat.isPinned && (
              <Pin
                className="w-[15px] h-[15px] rotate-45 shrink-0"
                style={{
                  color: palette.secondaryText,
                  fill: palette.secondaryText,
                }}
              />
            )}
            {isUnread && (
              <span
                style={{
                  backgroundColor: palette.accentColor,
                  color: palette.badgeText,
                }}
                className="min-w-[20px] h-[20px] px-[6px] rounded-full text-[11.5px] font-bold flex items-center justify-center tabular-nums leading-none"
              >
                {unreadCountVal > 999 ? '999+' : unreadCountVal}
              </span>
            )}
          </div>
        </div>
      </div>

      <div
        style={{ backgroundColor: palette.dividerColor }}
        className="absolute bottom-0 right-4 left-[78px] h-[1px] pointer-events-none"
      />
    </div>
  );
};
