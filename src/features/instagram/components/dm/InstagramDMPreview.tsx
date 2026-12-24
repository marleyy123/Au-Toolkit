import React, { forwardRef } from 'react';
import { InstagramDMData, InstagramDMMessage } from '../../../../types';
import { IOSEmojiText } from '../../../../utils/iosEmoji';
import { useLanguage } from '../../../../context/LanguageContext';
import { ChatAddBottomSheet } from '../../../../components/ChatAddBottomSheet';
import { ChatDragSideIndicator } from '../../../../components/ChatDragSideIndicator';
import { ChatScrollNavigator } from '../../../../components/ChatScrollNavigator';
import { InstagramDMHeader } from './preview/InstagramDMHeader';
import { InstagramDMInputBar } from './preview/InstagramDMInputBar';
import { InstagramDMMessageBubble } from './preview/InstagramDMMessageBubble';
import { ProfileHeaderCard } from './preview/InstagramDMProfileHeaderCard';
import { InstagramDMRequestPrompt } from './preview/InstagramDMRequestPrompt';
import { useInstagramDMPreview } from './hooks/useInstagramDMPreview';

interface Props {
  data: InstagramDMData;
  previewRef?: React.RefObject<HTMLDivElement | null>;
  onUpdateMessageText?: (id: string, newText: string) => void;
  onChange?: (data: InstagramDMData) => void;
}

export const InstagramDMPreview = forwardRef<HTMLDivElement, Props>(
  ({ data, previewRef, onUpdateMessageText, onChange }, ref) => {
    const { language } = useLanguage();
    const targetRef = previewRef || ref;
    const isDark = data.theme !== 'light';
    const [focusedBubbleIdx, setFocusedBubbleIdx] = React.useState<number | null>(null);

    const {
      messages,
      chatScrollRef,
      groupMemberNames,
      dragControls,
      editingId,
      editingText,
      setEditingText,
      editingTimeId,
      setEditingTimeId,
      editingTimeValue,
      setEditingTimeValue,
      isAddSheetOpen,
      setIsAddSheetOpen,
      handleStartEditing,
      handleSaveEditing,
      handleCancelEditing,
      handleMoveMessageUp,
      handleMoveMessageDown,
      handleToggleMessageSide,
      handleStartTimeEditing,
      handleSaveTimeEditing,
      handleAddFromSheet,
    } = useInstagramDMPreview({ data, language, onUpdateMessageText, onChange });

    const renderInteractiveTimestamp = (msg: InstagramDMMessage, index: number) => {
      const isEditingThis = editingTimeId === (msg.id || String(index));
      const value = msg.time || '12.00';

      if (isEditingThis) {
        return (
          <span className="inline-flex items-center z-30 pointer-events-auto" onClick={(e) => e.stopPropagation()}>
            <input
              autoFocus
              type="text"
              value={editingTimeValue}
              onChange={(e) => setEditingTimeValue(e.target.value)}
              onBlur={() => handleSaveTimeEditing(msg.id || String(index))}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleSaveTimeEditing(msg.id || String(index));
                } else if (e.key === 'Escape') {
                  setEditingTimeId(null);
                }
              }}
              placeholder="12.00"
              className="w-16 text-[10px] leading-tight font-mono font-bold bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-purple-500 rounded px-1 py-0 shadow-xs outline-none text-center"
            />
          </span>
        );
      }

      return (
        <span
          onClick={(e) => {
            e.stopPropagation();
            handleStartTimeEditing(msg.id || String(index), msg.time);
          }}
          className="cursor-pointer hover:underline hover:opacity-100 transition-opacity tracking-tight leading-none pointer-events-auto inline-block select-none font-normal text-[10.5px] opacity-80"
          title="Klik untuk ubah jam"
        >
          <IOSEmojiText text={value} />
        </span>
      );
    };

    const getAspectRatioClass = () => {
      const ratio = data.aspectRatio || '4:5';
      if (ratio === '1:1') return 'aspect-square';
      if (ratio === '4:5') return 'aspect-[4/5]';
      return 'aspect-[9/16]';
    };

    const getCanvasBackgroundStyle = (): React.CSSProperties => {
      if (data.customWallpaper) {
        const safeWallpaperUrl = data.customWallpaper.replace(/"/g, '\\"');
        return {
          backgroundImage: `url("${safeWallpaperUrl}")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          imageRendering: 'auto',
          filter: 'none',
          WebkitFilter: 'none',
        };
      }
      if (data.useCustomTheme && data.customBgColor) {
        return { background: data.customBgColor };
      }
      return { background: isDark ? '#000000' : '#fafafa' };
    };

    const isSameGroupSender = (a: InstagramDMMessage, b: InstagramDMMessage) => {
      if (a.type === 'system' || b.type === 'system' || a.sender === 'system' || b.sender === 'system') {
        return false;
      }
      if (a.sender !== b.sender) return false;
      if (a.sender === 'outgoing' || !data.isGroupChat) return true;
      const aKey = (a.senderName || '').trim().toLowerCase() || '__default__';
      const bKey = (b.senderName || '').trim().toLowerCase() || '__default__';
      return aKey === bKey;
    };

    return (
      <div
        ref={targetRef}
        id="preview-target"
        style={{
          fontFamily:
            '"Apple Color Emoji", "SF Pro Display", "SF Pro Text", -apple-system, BlinkMacSystemFont, "Segoe UI Emoji", "Noto Color Emoji", sans-serif',
          borderRadius: 'var(--preview-corner-radius, 0px)',
          ...getCanvasBackgroundStyle(),
          color: data.useCustomTheme && data.customTextColor ? data.customTextColor : undefined,
        }}
        className={`w-[380px] min-w-[380px] max-w-[380px] shrink-0 ${getAspectRatioClass()} mx-auto overflow-hidden shadow-2xl border-none outline-none relative select-none flex flex-col justify-between transition-all duration-200 overflow-x-hidden`}
      >
        <div
          className="transition-[filter,opacity] duration-150"
          style={focusedBubbleIdx !== null ? { filter: 'blur(4px)', opacity: 0.7 } : undefined}
        >
          <InstagramDMHeader data={data} isDark={isDark} onChange={onChange} />
        </div>

        <div className="relative flex-1 min-h-0 w-full flex flex-col">
          <div
            ref={chatScrollRef}
            data-chat-scroll="true"
            onClick={() => {
              dragControls.setActiveBubbleIndex(null);
              setFocusedBubbleIdx(null);
            }}
            onDragOver={dragControls.handleContainerDragOver}
            onDrop={dragControls.handleContainerDrop}
            className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden no-scrollbar w-full px-3 py-2 flex flex-col justify-start z-10 touch-pan-y relative"
          >
            <ChatDragSideIndicator side={dragControls.dragTargetSide} isId={language === 'id'} />

            {data.showProfileCard === true && (
              <ProfileHeaderCard data={data} isDark={isDark} onChange={onChange} />
            )}

            <div className="flex flex-col justify-end min-h-min mt-auto w-full">
              {(() => {
                const lastOutgoingIndex = messages.reduce(
                  (lastIndex, message, messageIndex) =>
                    message.sender === 'outgoing' ? messageIndex : lastIndex,
                  -1
                );

                return messages.map((msg, index) => {
                  const isPrevSame = index > 0 && isSameGroupSender(messages[index - 1], msg);
                  const isNextSame =
                    index < messages.length - 1 && isSameGroupSender(msg, messages[index + 1]);

                  return (
                    <div
                      key={msg.id || index}
                      className="transition-[filter,opacity] duration-150"
                      style={
                        focusedBubbleIdx !== null && focusedBubbleIdx !== index
                          ? { filter: 'blur(4px)', opacity: 0.65 }
                          : undefined
                      }
                    >
                      <InstagramDMMessageBubble
                        msg={msg}
                        data={data}
                        isDark={isDark}
                        index={index}
                        isPrevSame={isPrevSame}
                        isNextSame={isNextSame}
                        isLastOutgoing={index === lastOutgoingIndex}
                        isEditing={editingId === msg.id}
                        editingText={editingId === msg.id ? editingText : undefined}
                        onStartEdit={handleStartEditing}
                        onSaveEdit={handleSaveEditing}
                        onCancelEdit={handleCancelEditing}
                        onEditingTextChange={setEditingText}
                        onMoveMessageUp={handleMoveMessageUp}
                        onMoveMessageDown={handleMoveMessageDown}
                        onToggleMessageSide={handleToggleMessageSide}
                        renderInteractiveTimestamp={renderInteractiveTimestamp}
                        dragControls={dragControls}
                        isAnyEditing={editingId !== null || editingTimeId !== null}
                        onFocusMenuChange={(focused) => setFocusedBubbleIdx(focused ? index : null)}
                        onChange={onChange}
                      />
                    </div>
                  );
                });
              })()}
            </div>
          </div>

          <ChatScrollNavigator scrollRef={chatScrollRef} isDark={isDark} />
        </div>

        <div
          className="z-20 w-full relative transition-[filter,opacity] duration-150"
          style={focusedBubbleIdx !== null ? { filter: 'blur(4px)', opacity: 0.7 } : undefined}
        >
          {data.showMessageRequestPrompt ? (
            <InstagramDMRequestPrompt data={data} isDark={isDark} />
          ) : (
            <InstagramDMInputBar
              data={data}
              isDark={isDark}
              groupMemberNames={groupMemberNames}
              onOpenAddSheet={() => setIsAddSheetOpen(true)}
              onChange={onChange}
            />
          )}
        </div>

        {onChange && (
          <ChatAddBottomSheet
            isOpen={isAddSheetOpen}
            onClose={() => setIsAddSheetOpen(false)}
            onAdd={handleAddFromSheet}
            theme={isDark ? 'dark' : 'light'}
            leftLabel={(data.name || data.username || '').trim() || (language === 'id' ? 'Kamu' : 'You')}
            rightLabel={language === 'id' ? 'Aku' : 'Me'}
          />
        )}
      </div>
    );
  }
);

InstagramDMPreview.displayName = 'InstagramDMPreview';
