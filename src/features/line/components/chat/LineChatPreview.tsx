import React from 'react';
import { LineChatData, LineChatMessage } from '../../../../types';
import { useLanguage } from '../../../../context/LanguageContext';
import { ChatScrollNavigator } from '../../../../components/ChatScrollNavigator';
import { formatChatTime, cascadeMessageTime } from '../../../../utils/chatTimeUtils';
import { ChatDragSideIndicator } from '../../../../components/ChatDragSideIndicator';
import { ChatBubbleContextMenu } from '../../../../components/ChatBubbleContextMenu';
import { ChatAddBottomSheet } from '../../../../components/ChatAddBottomSheet';
import { ChatReplyDraftBanner } from '../../../../components/ChatRichAttachments';
import { stopCanvasDrag } from '../../../../components/InlinePreviewControls';
import {
  formatLineTimestamp,
  getLineCurrentTime,
  getLineAspectClass,
  resolveLineThemeStyles,
} from './LineThemeHelpers';
import { LineHeader } from './LineHeader';
import { LineMessageRow } from './LineMessageRow';
import { LineInputBar } from './LineInputBar';
import { useLineChatPreview } from '../../hooks/useLineChatPreview';

export { formatLineTimestamp, getLineCurrentTime };

interface Props {
  data: LineChatData;
  previewRef?: React.RefObject<HTMLDivElement | null>;
  onUpdateMessageText?: (id: string, newText: string) => void;
  onChange?: (updated: LineChatData) => void;
}

export const LineChatPreview: React.FC<Props> = ({ data, previewRef, onUpdateMessageText, onChange }) => {
  const { isId } = useLanguage();
  const {
    contactName = '',
    showHeader = true,
    showInputBar = true,
    aspectRatio = '9:16',
    isGroupChat = false,
    messages = [],
  } = data || {};

  const {
    editingId,
    editingText,
    setEditingText,
    editingTimeId,
    setEditingTimeId,
    editingTimeValue,
    setEditingTimeValue,
    isSendChooserOpen,
    setIsSendChooserOpen,
    isVoiceDrawerOpen,
    setIsVoiceDrawerOpen,
    activeSendSide,
    setActiveSendSide,
    activeSendMember,
    setActiveSendMember,
    draftSendTime,
    setDraftSendTime,
    groupMemberNames,
    composerInputRef,
    composerPillRef,
    isAddSheetOpen,
    setIsAddSheetOpen,
    replyDraft,
    setReplyDraft,
    menuState,
    setMenuState,
    chatScrollRef,
    clearSingleClickTimer,
    setMergedPreviewRef,
    handleSendWithSide,
    handleQuickSendImage,
    handleSendVoiceNote,
    handleSendButtonClick,
    handleSendButtonDoubleClick,
    dragControls,
    getBubbleMenuTriggerProps,
    handleAddFromSheet,
    handleStartEditing,
    handleSaveEditing,
    handleStartTimeEditing,
    handleSaveTimeEditing,
    scheduleSingleClickEdit,
    handleMoveMessageUp,
    handleMoveMessageDown,
    handleToggleMessageSide,
    handleDeleteMessage,
  } = useLineChatPreview({ data, isId, previewRef, onUpdateMessageText, onChange });

  const themeStyles = resolveLineThemeStyles(data);

  const renderInteractiveTimestamp = (
    msg: LineChatMessage,
    index: number,
    _isOutgoingMsg: boolean,
    customColor?: string,
    extraClasses = ''
  ) => {
    const isEditingThis = editingTimeId === (msg.id || String(index));
    const formatted = formatChatTime(msg.time, '12.00');
    const colorStyle = customColor || themeStyles.effectiveTimestampColor;

    if (isEditingThis) {
      return (
        <span
          data-html2canvas-ignore="true"
          className="inline-flex items-center gap-1 z-40 pointer-events-auto bg-white border border-purple-500 rounded-md px-1 py-0.5 shadow-lg"
          onClick={(e) => e.stopPropagation()}
        >
          <input
            autoFocus
            type="text"
            value={editingTimeValue}
            onChange={(e) => setEditingTimeValue(e.target.value)}
            onBlur={() => handleSaveTimeEditing(msg.id || String(index), false, data.autoTimeMode || 'smart')}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleSaveTimeEditing(msg.id || String(index), false, data.autoTimeMode || 'smart');
              } else if (e.key === 'Escape') {
                setEditingTimeId(null);
              }
            }}
            placeholder="12.00"
            className="w-11 text-[10px] leading-tight font-mono font-bold bg-transparent text-slate-900 outline-none text-center"
          />
          <button
            type="button"
            onMouseDown={(e) => {
              e.preventDefault();
              handleSaveTimeEditing(msg.id || String(index), false, 'step_1');
            }}
            className="px-1 py-0.5 text-[9px] font-bold bg-purple-600 text-white rounded hover:bg-purple-500 cursor-pointer leading-none"
            title={isId ? 'Auto urutkan jam +1 menit ke bawah' : 'Auto sequence +1 minute downstream'}
          >
            +1m↓
          </button>
          <button
            type="button"
            onMouseDown={(e) => {
              e.preventDefault();
              handleSaveTimeEditing(msg.id || String(index), false, 'same');
            }}
            className="px-1 py-0.5 text-[9px] font-bold bg-slate-200 text-slate-800 rounded hover:bg-slate-300 cursor-pointer leading-none"
            title={isId ? 'Samakan jam ini ke bawah' : 'Apply same time downstream'}
          >
            {isId ? 'Sama↓' : 'Same↓'}
          </button>
        </span>
      );
    }

    return (
      <span
        onPointerDown={onChange ? stopCanvasDrag : undefined}
        onMouseDown={onChange ? stopCanvasDrag : undefined}
        onClick={(e) => {
          if (!onChange) return;
          e.stopPropagation();
          clearSingleClickTimer();
          handleStartTimeEditing(msg.id || String(index), msg.time);
        }}
        onDoubleClick={(e) => e.stopPropagation()}
        style={{ color: colorStyle }}
        className={`no-drag cursor-pointer hover:underline hover:opacity-100 transition-opacity tracking-tight leading-none pointer-events-auto inline-block select-none font-normal text-[10px] ${extraClasses}`}
        title={isId ? 'Klik untuk ubah jam' : 'Click to change time'}
      >
        {formatted}
      </span>
    );
  };

  return (
    <div
      ref={setMergedPreviewRef}
      id="preview-target"
      style={{
        fontFamily: '"SF UI Text", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", sans-serif',
        borderRadius: 'var(--preview-corner-radius, 0px)',
        ...themeStyles.wallpaperStyle,
      }}
      className={`w-[380px] min-w-[380px] max-w-[380px] shrink-0 ${getLineAspectClass(aspectRatio)} mx-auto overflow-hidden shadow-2xl border-0 text-slate-900 relative select-none flex flex-col transition-all duration-200`}
    >
      {showHeader && (
        <LineHeader
          data={data}
          isId={isId}
          headerStyle={themeStyles.headerStyle}
          effectiveHeaderTextColor={themeStyles.effectiveHeaderTextColor}
          effectiveHeaderActionColor={themeStyles.effectiveHeaderActionColor}
          onChange={onChange}
        />
      )}

      <div className="relative flex-1 min-h-0 flex flex-col">
        <div
          ref={chatScrollRef}
          data-chat-scroll="true"
          onClick={() => dragControls.setActiveBubbleIndex(null)}
          onDragOver={dragControls.handleContainerDragOver}
          onDrop={dragControls.handleContainerDrop}
          className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden [ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden px-4 py-4 relative z-10 flex flex-col touch-pan-y"
        >
          <ChatDragSideIndicator side={dragControls.dragTargetSide} isId={isId} />
          {messages.map((msg, index) => (
            <LineMessageRow
              key={msg.id || index}
              msg={msg}
              index={index}
              messages={messages}
              data={data}
              isId={isId}
              isDarkCanvas={themeStyles.isDarkCanvas}
              activeSenderBg={themeStyles.activeSenderBg}
              activeReceiverBg={themeStyles.activeReceiverBg}
              activeSenderText={themeStyles.activeSenderText}
              activeReceiverText={themeStyles.activeReceiverText}
              effectiveTimestampColor={themeStyles.effectiveTimestampColor}
              effectiveReadStatusColor={themeStyles.effectiveReadStatusColor}
              editingId={editingId}
              editingText={editingText}
              editingTimeId={editingTimeId}
              hasActiveMenu={menuState !== null}
              activeBubbleIndex={dragControls.activeBubbleIndex}
              setEditingText={setEditingText}
              onStartEditing={handleStartEditing}
              onSaveEditing={handleSaveEditing}
              onMoveMessageUp={handleMoveMessageUp}
              onMoveMessageDown={handleMoveMessageDown}
              onToggleMessageSide={handleToggleMessageSide}
              onDeleteMessage={handleDeleteMessage}
              onChange={onChange}
              renderInteractiveTimestamp={renderInteractiveTimestamp}
              getBubbleMenuTriggerProps={getBubbleMenuTriggerProps}
              scheduleSingleClickEdit={scheduleSingleClickEdit}
              dragHandlers={dragControls}
            />
          ))}
        </div>
        <ChatScrollNavigator scrollRef={chatScrollRef} isDark={themeStyles.isDarkCanvas} />
      </div>

      {replyDraft && (
        <ChatReplyDraftBanner
          replyToSender={replyDraft.senderName}
          replyToText={replyDraft.text}
          onCancel={() => setReplyDraft(null)}
          isDark={themeStyles.isDarkCanvas}
        />
      )}

      {showInputBar && (
        <LineInputBar
          data={data}
          isId={isId}
          isDarkCanvas={themeStyles.isDarkCanvas}
          activeThemePreset={themeStyles.activeThemePreset}
          outerInputBarStyle={themeStyles.outerInputBarStyle}
          inputBoxStyle={themeStyles.inputBoxStyle}
          inputTextColor={themeStyles.inputTextColor}
          unifiedBottomIconColor={themeStyles.unifiedBottomIconColor}
          isVoiceDrawerOpen={isVoiceDrawerOpen}
          setIsVoiceDrawerOpen={setIsVoiceDrawerOpen}
          isSendChooserOpen={isSendChooserOpen}
          setIsSendChooserOpen={setIsSendChooserOpen}
          activeSendSide={activeSendSide}
          setActiveSendSide={setActiveSendSide}
          activeSendMember={activeSendMember}
          setActiveSendMember={setActiveSendMember}
          draftSendTime={draftSendTime}
          setDraftSendTime={setDraftSendTime}
          groupMemberNames={groupMemberNames}
          composerInputRef={composerInputRef}
          composerPillRef={composerPillRef}
          onOpenAddSheet={() => setIsAddSheetOpen(true)}
          onQuickSendImage={handleQuickSendImage}
          onSendWithSide={handleSendWithSide}
          onSendVoiceNote={handleSendVoiceNote}
          onSendButtonClick={handleSendButtonClick}
          onSendButtonDoubleClick={handleSendButtonDoubleClick}
          onChange={onChange}
        />
      )}

      {(() => {
        if (!menuState || !onChange) return null;
        const activeMsg = messages[menuState.index];
        if (!activeMsg) return null;
        const activeIsOutgoing = activeMsg.sender === 'outgoing';
        const activeType = activeMsg.type || (activeMsg.stickerUrl ? 'sticker' : activeMsg.imageUrl ? 'image' : 'text');
        const activeId = activeMsg.id || String(menuState.index);
        return (
          <ChatBubbleContextMenu
            isOpen={true}
            anchorRect={menuState.rect}
            onClose={() => {
              setMenuState(null);
              dragControls.setActiveBubbleIndex(null);
            }}
            isOutgoing={activeIsOutgoing}
            activeReaction={activeMsg.reactionEmoji}
            onSelectReaction={(emoji) => {
              const updated = messages.map((m, idx) =>
                idx === menuState.index ? { ...m, reactionEmoji: emoji || undefined } : m
              );
              onChange({ ...data, messages: updated });
            }}
            onReply={() => {
              setReplyDraft({
                senderName: activeIsOutgoing ? (isId ? 'Kamu' : 'You') : (activeMsg.senderName || contactName || (isId ? 'Kontak' : 'Contact')),
                text: activeMsg.text || (isId ? 'Pesan' : 'Message'),
              });
            }}
            onEditText={
              !activeMsg.isRecalled && activeType !== 'recalled' && activeType !== 'sticker'
                ? () => handleStartEditing(activeId, activeMsg.text || '')
                : undefined
            }
            onChangeSender={() => handleToggleMessageSide(menuState.index)}
            isGroupChat={isGroupChat}
            senderName={activeMsg.senderName || ''}
            onChangeSenderName={(name) => {
              const updated = messages.map((m, idx) =>
                idx === menuState.index ? { ...m, senderName: name } : m
              );
              onChange({ ...data, messages: updated });
            }}
            currentTime={formatChatTime(activeMsg.time, '12.00')}
            onSaveTime={(newTime, mode = 'single') => {
              const cleanTime = formatChatTime(newTime, '12.00');
              const updated = cascadeMessageTime(
                messages,
                menuState.index,
                cleanTime,
                false,
                mode === 'step_1' ? 'step_1' : mode === 'same' ? 'same' : 'smart'
              );
              onChange({ ...data, messages: updated });
            }}
            canMoveUp={menuState.index > 0}
            canMoveDown={menuState.index < messages.length - 1}
            onMoveUp={() => handleMoveMessageUp(menuState.index)}
            onMoveDown={() => handleMoveMessageDown(menuState.index)}
            onDuplicate={() => {
              const clone: LineChatMessage = {
                ...activeMsg,
                id: `line-msg-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
              };
              const list = [...messages];
              list.splice(menuState.index + 1, 0, clone);
              onChange({ ...data, messages: list });
            }}
            onToggleReadStatus={
              activeIsOutgoing
                ? () => {
                    const updated = messages.map((m, idx) =>
                      idx === menuState.index ? { ...m, isRead: m.isRead === false } : m
                    );
                    onChange({ ...data, messages: updated });
                  }
                : undefined
            }
            readStatusLabel={
              activeMsg.isRead === false
                ? (isId ? 'Tandai sudah dibaca' : 'Mark as read')
                : (isId ? 'Tandai belum dibaca' : 'Mark as unread')
            }
            onDelete={() => {
              handleDeleteMessage(menuState.index);
              setMenuState(null);
            }}
          />
        );
      })()}

      {onChange && (
        <ChatAddBottomSheet
          isOpen={isAddSheetOpen}
          onClose={() => setIsAddSheetOpen(false)}
          onAdd={handleAddFromSheet}
          theme={themeStyles.isDarkCanvas ? 'dark' : 'light'}
          leftLabel={contactName?.trim() ? contactName : (isId ? 'Kamu' : 'You')}
          rightLabel={isId ? 'Saya' : 'Me'}
        />
      )}
    </div>
  );
};
