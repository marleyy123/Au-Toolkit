import React from 'react';
import { createPortal } from 'react-dom';
import { Layers, LayoutGrid, Rows3 } from 'lucide-react';
import { IMessageChatData, IMessageItem, IMessageTapback } from '../../types';
import { ChatScrollNavigator } from '../../components/ChatScrollNavigator';
import { ImageCropperModal } from '../../components/ImageCropperModal';
import { ChatDragSideIndicator } from '../../components/ChatDragSideIndicator';
import { IMessageBubbleContextMenu } from './IMessageBubbleContextMenu';
import { ChatAddBottomSheet } from '../../components/ChatAddBottomSheet';
import { ChatReplyDraftBanner } from '../../components/ChatRichAttachments';
import { useLanguage } from '../../context/LanguageContext';
import { isLightColor } from './imessage/IMessagePreviewHelpers';
import { IMessageHeader } from './imessage/IMessageHeader';
import { IMessageMessageRow } from './imessage/IMessageMessageRow';
import { IMessageComposerBar } from './imessage/IMessageComposerBar';
import { useIMessageChatPreview } from './imessage/hooks/useIMessageChatPreview';

interface Props {
  data: IMessageChatData;
  previewRef?: React.RefObject<HTMLDivElement | null>;
  onUpdateMessageText?: (id: string, newText: string) => void;
  onChange?: (updated: IMessageChatData) => void;
}

export const IMessageChatPreview: React.FC<Props> = ({
  data,
  previewRef,
  onUpdateMessageText,
  onChange,
}) => {
  const { isId } = useLanguage();
  const {
    chatType = 'direct',
    contactName = '',
    showHeader = true,
    theme = 'light',
    uiStyle = 'ios26-glass',
    aspectRatio = '4:5',
    chatBackground = '',
    chatWallpaperUrl = '',
    wallpaperBlur = 0,
    wallpaperDim = 0,
    accentColor = '#007AFF',
    isGlassBubble = true,
    useCustomColors = false,
    senderBubbleColor: customSenderColor,
    receiverBubbleColor: customReceiverColor,
    senderTextColor: customSenderTextColor,
    receiverTextColor: customReceiverTextColor,
    textSize = 15,
    imageSize = 235,
    bubbleMaxWidth,
    bubbleSpacing = 12,
    sameSenderGap,
    differentSenderGap,
    bubbleRoundness = 20,
    showInputBar = true,
    messageText = '',
    composerRightIcon = 'auto',
  } = (data || {}) as IMessageChatData;

  const {
    messages,
    setMergedPreviewRef,
    chatContainerRef,
    composerFileInputRef,
    composerInputRef,
    composerRowRef,
    editingId,
    setEditingId,
    editingText,
    setEditingText,
    isComposerFocused,
    setIsComposerFocused,
    isSendChooserOpen,
    setIsSendChooserOpen,
    activeSendSide,
    setActiveSendSide,
    activeSendMember,
    setActiveSendMember,
    draftSendTime,
    setDraftSendTime,
    groupMemberNames,
    isAddSheetOpen,
    setIsAddSheetOpen,
    isVoiceDrawerOpen,
    setIsVoiceDrawerOpen,
    replyDraft,
    setReplyDraft,
    menuState,
    setMenuState,
    cropQueue,
    clearSingleClickTimer,
    singleClickTimerRef,
    dragControls,
    stagedImages,
    handleStartEdit,
    handleSaveEdit,
    handleMoveMessageUp,
    handleMoveMessageDown,
    handleToggleMessageSide,
    handleDeleteMessage,
    handleChangePhotoLayout,
    handleAdjustMessageImageSize,
    handleQuickAddMessage,
    handleComposerFileChange,
    handleAdjustComposerPhoto,
    handleApplyPreviewCrop,
    handleCancelPreviewCrop,
    handleRemoveComposerImage,
    handleSendWithSide,
    handleOpenBubbleMenu,
    getBubbleMenuTriggerProps,
    handleAddFromSheet,
    handleTriggerSendChooser,
    handleSendButtonClick,
    handleSendButtonDoubleClick,
  } = useIMessageChatPreview({ data, isId, previewRef, onUpdateMessageText, onChange });

  const isDark = theme === 'dark';
  const isLiquidGlass = uiStyle !== 'classic';

  const lastOutgoingMsgIndex = React.useMemo(() => {
    for (let i = (messages?.length || 0) - 1; i >= 0; i--) {
      const m = messages[i];
      if (m && m.sender === 'me' && m.type !== 'date' && m.type !== 'system' && m.type !== 'deleted') {
        return i;
      }
    }
    return -1;
  }, [messages]);

  const baseSolidBg =
    useCustomColors && chatBackground
      ? chatBackground
      : isDark
      ? '#0E0E10'
      : '#FFFFFF';

  const currentAccent = useCustomColors && accentColor ? accentColor : '#007AFF';
  const isLightAccent = isLightColor(currentAccent);
  const sendButtonArrowColor = isLightAccent ? '#18181B' : '#FFFFFF';
  const defaultSenderBg = '#007AFF';
  const defaultReceiverBg = isDark
    ? isLiquidGlass
      ? 'rgba(46, 46, 48, 0.74)'
      : '#262629'
    : isLiquidGlass
    ? 'rgba(233, 233, 235, 0.88)'
    : '#E9E9EB';
  const defaultSenderText = '#FFFFFF';
  const defaultReceiverText = isDark ? '#FFFFFF' : '#000000';

  const senderBubbleColor = useCustomColors && customSenderColor ? customSenderColor : defaultSenderBg;
  const receiverBubbleColor = useCustomColors && customReceiverColor ? customReceiverColor : defaultReceiverBg;
  const senderTextColor = useCustomColors && customSenderTextColor ? customSenderTextColor : defaultSenderText;
  const receiverTextColor = useCustomColors && customReceiverTextColor ? customReceiverTextColor : defaultReceiverText;

  const aspectClass =
    aspectRatio === '1:1'
      ? 'aspect-square'
      : aspectRatio === '9:16'
      ? 'aspect-[9/16]'
      : aspectRatio === '4:5'
      ? 'aspect-[4/5]'
      : 'aspect-[3/4]';

  const hasWallpaper = Boolean(chatWallpaperUrl && chatWallpaperUrl.trim() !== '');
  const clampedTextSize = Math.min(20, Math.max(12, Number(textSize) || 15));
  const clampedDiffGap = Math.min(28, Math.max(2, Number(differentSenderGap ?? bubbleSpacing ?? 12)));
  const clampedSameGap = Math.min(
    16,
    Math.max(0, Number(sameSenderGap ?? Math.max(2, Math.round(clampedDiffGap * 0.25))))
  );
  const clampedRoundness = Math.min(26, Math.max(6, Number(bubbleRoundness ?? 20)));
  const clampedTightCorner = Math.max(4, Math.round(clampedRoundness * 0.35));
  const clampedBlur = Math.min(48, Math.max(0, Number(wallpaperBlur ?? 0)));
  const clampedDim = Math.min(90, Math.max(0, Number(wallpaperDim ?? 0)));

  const displayUsername = contactName && contactName.trim() ? contactName : (isId ? 'Nama' : 'Name');
  const hasComposerImage = stagedImages.length > 0;
  const hasComposerText = Boolean(messageText && messageText.trim() !== '');
  const showRightMusicIcon = composerRightIcon === 'music' && !hasComposerImage && !hasComposerText;
  const showRightMicIcon =
    !hasComposerImage &&
    !hasComposerText &&
    (composerRightIcon === 'mic' ||
      (composerRightIcon !== 'send' &&
        composerRightIcon !== 'music' &&
        isLiquidGlass));

  return (
    <div
      ref={setMergedPreviewRef}
      id="export-imessage-chat"
      data-au-orig-id="export-imessage-chat"
      data-no-swipe="true"
      className={`w-[375px] min-w-[375px] max-w-[375px] ${aspectClass} mx-auto relative flex flex-col justify-between select-none overflow-hidden transition-colors`}
      style={{
        backgroundColor: baseSolidBg,
        color: isDark ? '#FFFFFF' : '#000000',
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Helvetica Neue", Arial, sans-serif',
      }}
    >
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden z-0 transition-[filter] duration-150"
        style={menuState ? { filter: 'blur(7px)' } : undefined}
      >
        {hasWallpaper ? (
          <>
            <img
              src={chatWallpaperUrl}
              alt="iMessage Wallpaper"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover"
              style={{
                filter: clampedBlur > 0 ? `blur(${clampedBlur}px)` : undefined,
                transform: clampedBlur > 0 ? 'scale(1.12)' : undefined,
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                backgroundColor: isDark
                  ? `rgba(8, 8, 10, ${clampedDim / 100})`
                  : `rgba(255, 255, 255, ${clampedDim / 100})`,
              }}
            />
          </>
        ) : useCustomColors && chatBackground ? (
          <div className="absolute inset-0" style={{ backgroundColor: chatBackground }} />
        ) : isDark ? (
          <>
            <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(160deg, #161514 0%, #0d0d0f 48%, #151412 100%)' }}
            />
            <div
              className="absolute -top-12 left-1/2 -translate-x-1/2 w-[360px] h-[250px] rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(110, 86, 62, 0.20) 0%, rgba(56, 46, 38, 0.08) 48%, transparent 72%)' }}
            />
            <div
              className="absolute top-[34%] -right-20 w-[290px] h-[290px] rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(92, 82, 72, 0.18) 0%, rgba(45, 42, 40, 0.06) 52%, transparent 74%)' }}
            />
            <div
              className="absolute bottom-[12%] -left-16 w-[280px] h-[260px] rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(72, 66, 60, 0.16) 0%, transparent 70%)' }}
            />
          </>
        ) : (
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(180deg, #FBFBFD 0%, #FFFFFF 48%, #F4F5F8 100%)' }}
          />
        )}
      </div>

      {showHeader !== false && (
        <div
          className="transition-[filter] duration-150"
          style={menuState ? { filter: 'blur(7px)' } : undefined}
        >
          <IMessageHeader
            data={data}
            isLiquidGlass={isLiquidGlass}
            isDark={isDark}
            isId={isId}
            currentAccent={currentAccent}
            displayUsername={displayUsername}
            onChange={onChange}
          />
        </div>
      )}

      <div
        className="relative flex-1 min-h-0 w-full flex flex-col transition-[filter] duration-150"
        style={menuState ? { filter: 'blur(7px)' } : undefined}
      >
        <div
          ref={chatContainerRef}
          data-chat-scroll="true"
          data-lockscreen-scroll="true"
          data-no-swipe="true"
          onClick={() => dragControls.setActiveBubbleIndex(null)}
          onDragOver={dragControls.handleContainerDragOver}
          onDrop={dragControls.handleContainerDrop}
          className="no-drag flex-1 min-h-0 w-full overflow-y-auto overflow-x-hidden px-3 pt-1 pb-2 no-scrollbar relative z-10 group/chat touch-pan-y"
        >
          <ChatDragSideIndicator side={dragControls.dragTargetSide} isId={isId} />
          <div className="min-h-full flex flex-col justify-start pt-2">
            {messages && messages.length > 0 ? (
              messages.map((msg, idx) => (
                <IMessageMessageRow
                  key={msg.id || idx}
                  msg={msg}
                  idx={idx}
                  messages={messages}
                  data={data}
                  isDark={isDark}
                  isId={isId}
                  isLiquidGlass={isLiquidGlass}
                  isGlassBubble={isGlassBubble}
                  currentAccent={currentAccent}
                  senderBubbleColor={senderBubbleColor}
                  receiverBubbleColor={receiverBubbleColor}
                  senderTextColor={senderTextColor}
                  receiverTextColor={receiverTextColor}
                  clampedTextSize={clampedTextSize}
                  clampedDiffGap={clampedDiffGap}
                  clampedSameGap={clampedSameGap}
                  clampedRoundness={clampedRoundness}
                  clampedTightCorner={clampedTightCorner}
                  imageSize={imageSize}
                  bubbleMaxWidth={bubbleMaxWidth}
                  editingId={editingId}
                  editingText={editingText}
                  setEditingId={setEditingId}
                  setEditingText={setEditingText}
                  handleStartEdit={handleStartEdit}
                  handleSaveEdit={handleSaveEdit}
                  clearSingleClickTimer={clearSingleClickTimer}
                  singleClickTimerRef={singleClickTimerRef}
                  menuOpen={Boolean(menuState)}
                  onOpenBubbleMenu={handleOpenBubbleMenu}
                  getBubbleMenuTriggerProps={getBubbleMenuTriggerProps}
                  dragControls={dragControls}
                  onMoveMessageUp={handleMoveMessageUp}
                  onMoveMessageDown={handleMoveMessageDown}
                  onToggleMessageSide={handleToggleMessageSide}
                  onDeleteMessage={handleDeleteMessage}
                  onChangePhotoLayout={handleChangePhotoLayout}
                  onAdjustMessageImageSize={handleAdjustMessageImageSize}
                  isLastOutgoing={idx === lastOutgoingMsgIndex}
                  onChange={onChange}
                />
              ))
            ) : (
              <div className={`text-center py-8 text-xs ${isDark ? 'text-white/40' : 'text-[#8E8E93]'}`}>
                {isId
                  ? 'Belum ada pesan. Tambahkan pesan langsung di bawah atau dari panel editor.'
                  : 'No messages yet. Add messages directly below or from the editor.'}
              </div>
            )}

            {showInputBar === false && onChange && (
              <div
                data-html2canvas-ignore="true"
                data-export-ignore="true"
                onClick={(e) => e.stopPropagation()}
                className="flex items-center justify-center gap-2 pt-2 pb-1 opacity-0 group-hover/chat:opacity-100 focus-within:opacity-100 transition-opacity print:hidden"
              >
                <button
                  type="button"
                  onClick={() => handleQuickAddMessage('them')}
                  className="px-2.5 py-1 rounded-full bg-slate-900/80 hover:bg-slate-800 text-white text-[11px] font-semibold border border-white/15 backdrop-blur-md shadow-md cursor-pointer transition-all"
                >
                  {isId ? '+ Kiri' : '+ Left'}
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickAddMessage('me')}
                  className="px-2.5 py-1 rounded-full bg-purple-600/90 hover:bg-purple-500 text-white text-[11px] font-semibold border border-white/15 backdrop-blur-md shadow-md cursor-pointer transition-all"
                >
                  {isId ? '+ Kanan' : '+ Right'}
                </button>
              </div>
            )}
          </div>
        </div>
        <ChatScrollNavigator scrollRef={chatContainerRef} isDark={isDark} />
      </div>

      {replyDraft && (
        <ChatReplyDraftBanner
          replyToSender={replyDraft.senderName}
          replyToText={replyDraft.text}
          onCancel={() => setReplyDraft(null)}
          isDark={isDark}
        />
      )}

      {showInputBar !== false && (
        <div
          className="transition-[filter] duration-150"
          style={menuState ? { filter: 'blur(7px)' } : undefined}
        >
          <IMessageComposerBar
            data={data}
            isDark={isDark}
            isId={isId}
            isLiquidGlass={isLiquidGlass}
            currentAccent={currentAccent}
            sendButtonArrowColor={sendButtonArrowColor}
            isLightAccent={isLightAccent}
            stagedImages={stagedImages}
            hasComposerImage={hasComposerImage}
            hasComposerText={hasComposerText}
            showRightMusicIcon={showRightMusicIcon}
            showRightMicIcon={showRightMicIcon}
            imageSize={imageSize}
            groupMemberNames={groupMemberNames}
            composerFileInputRef={composerFileInputRef}
            composerInputRef={composerInputRef}
            composerRowRef={composerRowRef}
            isComposerFocused={isComposerFocused}
            setIsComposerFocused={setIsComposerFocused}
            isSendChooserOpen={isSendChooserOpen}
            setIsSendChooserOpen={setIsSendChooserOpen}
            activeSendSide={activeSendSide}
            setActiveSendSide={setActiveSendSide}
            activeSendMember={activeSendMember}
            setActiveSendMember={setActiveSendMember}
            draftSendTime={draftSendTime}
            setDraftSendTime={setDraftSendTime}
            isVoiceDrawerOpen={isVoiceDrawerOpen}
            setIsVoiceDrawerOpen={setIsVoiceDrawerOpen}
            setIsAddSheetOpen={setIsAddSheetOpen}
            handleComposerFileChange={handleComposerFileChange}
            handleAdjustComposerPhoto={handleAdjustComposerPhoto}
            handleRemoveComposerImage={handleRemoveComposerImage}
            handleSendWithSide={handleSendWithSide}
            handleTriggerSendChooser={handleTriggerSendChooser}
            handleSendButtonClick={handleSendButtonClick}
            handleSendButtonDoubleClick={handleSendButtonDoubleClick}
            onChange={onChange}
          />
        </div>
      )}

      {cropQueue.length > 0 &&
        typeof document !== 'undefined' &&
        createPortal(
          <ImageCropperModal
            isOpen={cropQueue.length > 0}
            imageSrc={cropQueue[0]?.src || ''}
            sessionId={cropQueue[0]?.id}
            onClose={handleCancelPreviewCrop}
            onCropComplete={handleApplyPreviewCrop}
            cropShape="rect"
            allow916={true}
          />,
          document.body
        )}

      {(() => {
        if (!menuState || !onChange) return null;
        const activeMsg = messages[menuState.index];
        if (!activeMsg) return null;
        const activeIsMe = activeMsg.sender === 'me';
        const activeImgs = (activeMsg.images || []).filter((u) => u && u.trim() !== '');
        const activeHasImgs = activeImgs.length > 0;
        const activeHasText = Boolean(activeMsg.text && activeMsg.text.trim() !== '');
        return (
          <IMessageBubbleContextMenu
            isOpen={true}
            anchorRect={menuState.rect}
            bubbleElement={menuState.bubbleEl}
            onClose={() => {
              setMenuState(null);
              dragControls.setActiveBubbleIndex(null);
            }}
            isDark={isDark}
            isOutgoing={activeIsMe}
            messageText={activeMsg.text || ''}
            activeTapback={activeMsg.tapback}
            activeReaction={activeMsg.reactionEmoji}
            activeStickerPeek={activeMsg.stickerPeek}
            onSelectTapback={(tapback) => {
              const updated = messages.map((m, i) =>
                i === menuState.index
                  ? {
                      ...m,
                      tapback,
                      reactionEmoji: tapback !== 'none' ? undefined : m.reactionEmoji,
                    }
                  : m
              );
              onChange({ ...data, messages: updated });
            }}
            onSelectReaction={(emoji) => {
              const updated = messages.map((m, i) =>
                i === menuState.index
                  ? {
                      ...m,
                      reactionEmoji: emoji || undefined,
                      tapback: emoji ? ('none' as IMessageTapback) : m.tapback,
                    }
                  : m
              );
              onChange({ ...data, messages: updated });
            }}
            onAttachSticker={(stickerVal) => {
              const updated = messages.map((m, i) =>
                i === menuState.index ? { ...m, stickerPeek: stickerVal || undefined } : m
              );
              onChange({ ...data, messages: updated });
            }}
            onReply={() => {
              setReplyDraft({
                senderName: activeIsMe ? (isId ? 'Kamu' : 'You') : (activeMsg.senderName || contactName || (isId ? 'Kontak' : 'Contact')),
                text: activeMsg.text || activeMsg.dateText || (activeHasImgs ? (isId ? 'Foto' : 'Photo') : (isId ? 'Pesan' : 'Message')),
              });
            }}
            onCopy={() => {
              const textToCopy = activeMsg.text || activeMsg.dateText || '';
              if (textToCopy && typeof navigator !== 'undefined' && navigator.clipboard) {
                navigator.clipboard.writeText(textToCopy).catch(() => {});
              }
            }}
            onUpdateText={(newText) => {
              const updated = messages.map((m, i) =>
                i === menuState.index ? { ...m, text: newText } : m
              );
              onChange({ ...data, messages: updated });
            }}
            onEditText={
              activeHasText || !activeHasImgs ? () => handleStartEdit(activeMsg) : undefined
            }
            onChangeSender={() => handleToggleMessageSide(menuState.index)}
            isGroupChat={chatType === 'group'}
            senderName={activeMsg.senderName || ''}
            onChangeSenderName={(name) => {
              const updated = messages.map((m, i) =>
                i === menuState.index ? { ...m, senderName: name } : m
              );
              onChange({ ...data, messages: updated });
            }}
            currentTime={activeMsg.dateText || ''}
            onSaveTime={(newTime) => {
              const updated = messages.map((m, i) =>
                i === menuState.index
                  ? activeMsg.type === 'date'
                    ? { ...m, dateText: newTime }
                    : { ...m, dateText: newTime, showDateHeader: Boolean(newTime.trim()) }
                  : m
              );
              onChange({ ...data, messages: updated });
            }}
            canMoveUp={menuState.index > 0}
            canMoveDown={menuState.index < messages.length - 1}
            onMoveUp={() => handleMoveMessageUp(menuState.index)}
            onMoveDown={() => handleMoveMessageDown(menuState.index)}
            onDuplicate={() => {
              const clone: IMessageItem = {
                ...activeMsg,
                id: `imsg-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
              };
              const next = [...messages];
              next.splice(menuState.index + 1, 0, clone);
              onChange({ ...data, messages: next });
            }}
            extraActions={
              activeHasImgs ? (
                <div className="flex items-center gap-1 flex-wrap">
                  {activeImgs.length >= 2 &&
                    ([
                      { id: 'grid', title: isId ? 'Foto Grid' : 'Photo Grid', Icon: LayoutGrid },
                      { id: 'stacked', title: isId ? 'Berurutan' : 'Stacked', Icon: Rows3 },
                      { id: 'overlapping', title: isId ? 'Timpa-timpa' : 'Overlapping', Icon: Layers },
                    ] as const).map(({ id, title, Icon }) => {
                      const currentLayout = activeMsg.photoLayout || 'grid';
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => handleChangePhotoLayout(menuState.index, id)}
                          title={title}
                          className={`px-2 py-1 rounded-lg text-[10.5px] font-medium flex items-center gap-1 cursor-pointer ${
                            currentLayout === id
                              ? 'bg-sky-500 text-white'
                              : 'bg-white/10 text-white/80 hover:bg-white/20'
                          }`}
                        >
                          <Icon className="w-3 h-3" />
                          <span>{title}</span>
                        </button>
                      );
                    })}
                  <button
                    type="button"
                    onClick={() => handleAdjustMessageImageSize(menuState.index, -20)}
                    className="px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold cursor-pointer"
                    title={isId ? 'Perkecil Foto' : 'Shrink Photo'}
                  >
                    {isId ? '− Ukuran' : '− Size'}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAdjustMessageImageSize(menuState.index, 20)}
                    className="px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold cursor-pointer"
                    title={isId ? 'Perbesar Foto' : 'Enlarge Photo'}
                  >
                    {isId ? '+ Ukuran' : '+ Size'}
                  </button>
                </div>
              ) : undefined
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
          onPickPhotoDirectly={() => composerFileInputRef.current?.click()}
          theme={isDark ? 'dark' : 'light'}
          leftLabel={contactName?.trim() ? contactName : (isId ? 'Kamu' : 'You')}
          rightLabel={isId ? 'Saya' : 'Me'}
        />
      )}
    </div>
  );
};
