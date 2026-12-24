import React from 'react';
import {
  TikTokDMData,
  TikTokDMMessage,
  TikTokDMMessageStatus,
} from '../../types';
import { ChatScrollNavigator } from '../../components/ChatScrollNavigator';
import { ChatDragSideIndicator } from '../../components/ChatDragSideIndicator';
import { ChatBubbleContextMenu } from '../../components/ChatBubbleContextMenu';
import { ChatAddBottomSheet } from '../../components/ChatAddBottomSheet';
import { ChatReplyDraftBanner } from '../../components/ChatRichAttachments';
import { patchActiveTikTokConversation } from '../../utils/tiktokDmHelpers';
import { useLanguage } from '../../context/LanguageContext';
import { getTikTokAspectClass } from './tiktok-dm/TikTokDMIcons';
import { TikTokDMHeader } from './tiktok-dm/TikTokDMHeader';
import { TikTokDMProfileCard } from './tiktok-dm/TikTokDMProfileCard';
import { TikTokDMMessageRow } from './tiktok-dm/TikTokDMMessageRow';
import { TikTokDMComposer } from './tiktok-dm/TikTokDMComposer';
import { useTikTokDMPreview } from './tiktok-dm/hooks/useTikTokDMPreview';

interface Props {
  data: TikTokDMData;
  previewRef?: React.RefObject<HTMLDivElement | null>;
  onChange?: (data: TikTokDMData) => void;
  isPip?: boolean;
}

export const TikTokDMPreview: React.FC<Props> = ({
  data,
  previewRef,
  onChange,
  isPip = false,
}) => {
  const { isId } = useLanguage();
  const {
    safeData,
    messages,
    chatPartnerName,
    chatPartnerUsername,
    chatPartnerAvatar,
    chatPartnerStatus,
    isOnline,
    activeVerified,
    isGroupChat,
    groupAvatars,
    groupMembers,
    groupSenderNameMode,
    groupMemberNames,
    theme,
    localRef,
    chatRoomRef,
    chatScrollRef,
    galleryInputRef,
    videoInputRef,
    stickerInputRef,
    editingId,
    setEditingId,
    editingText,
    setEditingText,
    editingTimeId,
    setEditingTimeId,
    editingTimeValue,
    setEditingTimeValue,
    activePopover,
    setActivePopover,
    isSendChooserOpen,
    setIsSendChooserOpen,
    activeSendSide,
    setActiveSendSide,
    activeSendMember,
    setActiveSendMember,
    draftSendTime,
    setDraftSendTime,
    composerTextareaRef,
    composerPillRef,
    isAddSheetOpen,
    setIsAddSheetOpen,
    clearSingleClickTimer,
    singleClickTimerRef,
    replyDraft,
    setReplyDraft,
    menuState,
    setMenuState,
    activeVideoModalId,
    setActiveVideoModalId,
    stagedMedia,
    setStagedMedia,
    playingVoiceId,
    setPlayingVoiceId,
    voiceProgress,
    setVoiceProgress,
    emitData,
    commitMessages,
    dragControls,
    handleStartEditing,
    handleSaveEditing,
    handleStartTimeEditing,
    handleSaveTimeEditing,
    handleMoveMessageUp,
    handleMoveMessageDown,
    handleToggleMessageSide,
    handleDeleteMessage,
    appendMessage,
    handleSendDraftOrStaged,
    handleSendButtonClick,
    handleSendButtonDoubleClick,
    getBubbleMenuTriggerProps,
    handleAddFromSheet,
    handlePickGalleryFile,
    handlePickVideoFile,
    handlePickStickerFile,
    handleClearReaction,
    handleUpdateAvatarForIncoming,
  } = useTikTokDMPreview({ data, isId, isPip, onChange });

  const {
    backgroundImage = '',
    cardWidth = 390,
    showWatermark = false,
    watermarkText = '',
    aspectRatio = '4:5',
    sameSenderGap = 2,
    differentSenderGap = 10,
    bubbleRoundness = 20,
    imageSize = 200,
    messageTextSize = 14.5,
    bubbleMaxWidth = 76,
    textScale = 100,
    showProfileCard = false,
    followersCount = '',
    followingCount = '',
    likesCount = '',
    profileSubtitle = '',
    showSeenStatus = false,
    seenText = '',
    draftMessageText = '',
    composerSender = 'me',
    showPartnerStatus = true,
    showVoiceCallButton = true,
    chatBubbleMeColor = '',
  } = safeData;

  const scaleFont = (px: number) =>
    `${Math.round(px * ((textScale || 100) / 100) * 10) / 10}px`;

  const {
    isDark,
    customCanvasBg,
    hasWallpaper,
    surfaceBg,
    borderHairline,
  } = theme;

  const targetRef = previewRef || localRef;
  const containerWidth = Math.max(320, Math.min(440, cardWidth || 390));
  const groupAv1 = (groupAvatars[0] || chatPartnerAvatar || '').trim();
  const lastOutgoingIdx = messages.reduce(
    (acc, m, i) => (m.sender === 'me' && m.type !== 'system' && m.type !== 'timestamp' ? i : acc),
    -1
  );
  const canEdit = Boolean(onChange);

  return (
    <div className="w-full flex justify-center py-4 select-none">
      <div
        ref={targetRef}
        id="tiktok-dm-capture-area"
        data-au-export-target="true"
        style={{
          width: `${containerWidth}px`,
          maxWidth: '100%',
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Proxima Nova", "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
          borderRadius: 'var(--preview-corner-radius, 0px)',
        }}
        className={`relative flex flex-col transition-colors overflow-hidden ${getTikTokAspectClass(aspectRatio)} shadow-xl border ${surfaceBg} ${borderHairline}`}
      >
        <div ref={chatRoomRef} className="flex-1 flex flex-col min-w-0 min-h-0 relative">
          <input ref={galleryInputRef} type="file" accept="image/*" className="hidden" onChange={handlePickGalleryFile} />
          <input ref={videoInputRef} type="file" accept="video/*" className="hidden" onChange={handlePickVideoFile} />
          <input ref={stickerInputRef} type="file" accept="image/*" className="hidden" onChange={handlePickStickerFile} />

          <TikTokDMHeader
            safeData={safeData}
            theme={theme}
            isId={isId}
            isPip={isPip}
            canEdit={canEdit}
            scaleFont={scaleFont}
            chatPartnerName={chatPartnerName}
            chatPartnerUsername={chatPartnerUsername}
            chatPartnerAvatar={chatPartnerAvatar}
            chatPartnerStatus={chatPartnerStatus}
            isOnline={isOnline}
            activeVerified={activeVerified}
            isGroupChat={isGroupChat}
            groupAv1={groupAv1}
            groupMembers={groupMembers}
            showPartnerStatus={showPartnerStatus}
            showVoiceCallButton={showVoiceCallButton}
            isHeaderPopoverOpen={activePopover === 'header-edit'}
            onToggleHeaderPopover={() =>
              setActivePopover((cur) => (cur === 'header-edit' ? null : 'header-edit'))
            }
            onCloseHeaderPopover={() => setActivePopover(null)}
            onPatchConversation={(convPatch) =>
              emitData(patchActiveTikTokConversation(safeData, convPatch))
            }
            onEmitData={emitData}
          />

          <div className="relative flex-1 min-h-0 flex flex-col">
            <div
              ref={chatScrollRef}
              data-chat-scroll="true"
              onClick={() => dragControls.setActiveBubbleIndex(null)}
              onDragOver={dragControls.handleContainerDragOver}
              onDrop={dragControls.handleContainerDrop}
              style={{ ...(customCanvasBg ? { background: customCanvasBg } : {}) }}
              className={`relative z-10 flex-1 min-h-0 px-3 py-3 space-y-2 overflow-x-hidden overflow-y-auto touch-pan-y ${
                !customCanvasBg ? (isDark ? 'bg-[#0E0E10]' : 'bg-white') : ''
              }`}
            >
              {hasWallpaper && (
                <img
                  src={backgroundImage}
                  alt=""
                  className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover z-0"
                />
              )}
              <div className="relative z-10 flex flex-col">
                <ChatDragSideIndicator side={dragControls.dragTargetSide} isId={isId} />

                <TikTokDMProfileCard
                  showProfileCard={showProfileCard}
                  isEmpty={messages.length === 0}
                  theme={theme}
                  isId={isId}
                  scaleFont={scaleFont}
                  chatPartnerName={chatPartnerName}
                  chatPartnerUsername={chatPartnerUsername}
                  chatPartnerAvatar={chatPartnerAvatar}
                  groupAv1={groupAv1}
                  isGroupChat={isGroupChat}
                  activeVerified={activeVerified}
                  followingCount={followingCount}
                  followersCount={followersCount}
                  likesCount={likesCount}
                  profileSubtitle={profileSubtitle}
                />

                {messages.map((msg, visibleIdx) => (
                  <TikTokDMMessageRow
                    key={msg.id || visibleIdx}
                    msg={msg}
                    safeIdx={visibleIdx}
                    messages={messages}
                    theme={theme}
                    isId={isId}
                    isPip={isPip}
                    canEdit={canEdit}
                    scaleFont={scaleFont}
                    isGroupChat={isGroupChat}
                    groupAv1={groupAv1}
                    groupSenderNameMode={groupSenderNameMode}
                    chatPartnerName={chatPartnerName}
                    chatPartnerUsername={chatPartnerUsername}
                    chatPartnerAvatar={chatPartnerAvatar}
                    sameSenderGap={sameSenderGap}
                    differentSenderGap={differentSenderGap}
                    bubbleRoundness={bubbleRoundness}
                    imageSize={imageSize}
                    messageTextSize={messageTextSize}
                    bubbleMaxWidth={bubbleMaxWidth}
                    showSeenStatus={showSeenStatus}
                    seenText={seenText}
                    lastOutgoingIdx={lastOutgoingIdx}
                    editingId={editingId}
                    editingText={editingText}
                    setEditingText={setEditingText}
                    setEditingId={setEditingId}
                    editingTimeId={editingTimeId}
                    editingTimeValue={editingTimeValue}
                    setEditingTimeValue={setEditingTimeValue}
                    setEditingTimeId={setEditingTimeId}
                    menuIsOpen={menuState !== null}
                    activeVideoModalId={activeVideoModalId}
                    setActiveVideoModalId={setActiveVideoModalId}
                    playingVoiceId={playingVoiceId}
                    setPlayingVoiceId={setPlayingVoiceId}
                    voiceProgress={voiceProgress}
                    setVoiceProgress={setVoiceProgress}
                    dragControls={dragControls}
                    getBubbleMenuTriggerProps={getBubbleMenuTriggerProps}
                    clearSingleClickTimer={clearSingleClickTimer}
                    singleClickTimerRef={singleClickTimerRef}
                    onStartEditing={handleStartEditing}
                    onSaveEditing={handleSaveEditing}
                    onStartTimeEditing={handleStartTimeEditing}
                    onSaveTimeEditing={handleSaveTimeEditing}
                    onMoveMessageUp={handleMoveMessageUp}
                    onMoveMessageDown={handleMoveMessageDown}
                    onToggleMessageSide={handleToggleMessageSide}
                    onDeleteMessage={handleDeleteMessage}
                    onClearReaction={handleClearReaction}
                    onUpdateAvatarForIncoming={handleUpdateAvatarForIncoming}
                  />
                ))}
              </div>
            </div>
            <ChatScrollNavigator scrollRef={chatScrollRef} isDark={isDark} hidden={isPip} />
          </div>

          {replyDraft && !isPip && (
            <ChatReplyDraftBanner
              replyToSender={replyDraft.senderName}
              replyToText={replyDraft.text}
              onCancel={() => setReplyDraft(null)}
              isDark={isDark}
            />
          )}

          <TikTokDMComposer
            safeData={safeData}
            theme={theme}
            isId={isId}
            isPip={isPip}
            canEdit={canEdit}
            scaleFont={scaleFont}
            draftMessageText={draftMessageText}
            composerSender={composerSender}
            chatBubbleMeColor={chatBubbleMeColor}
            isGroupChat={isGroupChat}
            groupMemberNames={groupMemberNames}
            stagedMedia={stagedMedia}
            setStagedMedia={setStagedMedia}
            activePopover={activePopover}
            setActivePopover={setActivePopover}
            isSendChooserOpen={isSendChooserOpen}
            setIsSendChooserOpen={setIsSendChooserOpen}
            activeSendSide={activeSendSide}
            setActiveSendSide={setActiveSendSide}
            activeSendMember={activeSendMember}
            setActiveSendMember={setActiveSendMember}
            draftSendTime={draftSendTime}
            setDraftSendTime={setDraftSendTime}
            composerTextareaRef={composerTextareaRef}
            composerPillRef={composerPillRef}
            galleryInputRef={galleryInputRef}
            stickerInputRef={stickerInputRef}
            onEmitData={emitData}
            onAppendMessage={appendMessage}
            onSendDraftOrStaged={handleSendDraftOrStaged}
            onSendButtonClick={handleSendButtonClick}
            onSendButtonDoubleClick={handleSendButtonDoubleClick}
            onOpenAddSheet={() => setIsAddSheetOpen(true)}
          />

          {(() => {
            if (!menuState || !onChange || isPip) return null;
            const activeMsg = messages[menuState.index];
            if (!activeMsg) return null;
            const activeIsMe = activeMsg.sender === 'me';
            const activeId = activeMsg.id || String(menuState.index);
            return (
              <ChatBubbleContextMenu
                isOpen={true}
                anchorRect={menuState.rect}
                onClose={() => {
                  setMenuState(null);
                  dragControls.setActiveBubbleIndex(null);
                }}
                isOutgoing={activeIsMe}
                activeReaction={activeMsg.reactionEmoji}
                onSelectReaction={(emoji) => {
                  const updated = messages.map((m, idx) =>
                    idx === menuState.index ? { ...m, reactionEmoji: emoji || undefined } : m
                  );
                  commitMessages(updated);
                }}
                onReply={() => {
                  setReplyDraft({
                    senderName: activeIsMe ? (isId ? 'Anda' : 'You') : (chatPartnerName || (isId ? 'Pengguna' : 'User')),
                    text: activeMsg.text || activeMsg.caption || activeMsg.timestamp || (isId ? 'Pesan' : 'Message'),
                  });
                }}
                onEditText={
                  activeMsg.type === 'text' || activeMsg.type === 'timestamp' || activeMsg.type === 'system'
                    ? () => {
                        if (activeMsg.type === 'timestamp') {
                          const val = activeMsg.timestamp || '';
                          const updated = messages.map((m, idx) =>
                            idx === menuState.index ? { ...m, text: val || (isId ? 'Hari ini 21:06' : 'Today 9:06 PM') } : m
                          );
                          commitMessages(updated);
                        }
                        handleStartEditing(activeId, activeMsg.text || activeMsg.timestamp || '');
                      }
                    : undefined
                }
                onChangeSender={() => handleToggleMessageSide(menuState.index)}
                currentTime={activeMsg.time || activeMsg.timestamp || ''}
                onSaveTime={(newTime) => {
                  const updated = messages.map((m, idx) =>
                    idx === menuState.index
                      ? m.type === 'timestamp'
                        ? { ...m, timestamp: newTime }
                        : { ...m, time: newTime }
                      : m
                  );
                  commitMessages(updated);
                }}
                canMoveUp={menuState.index > 0}
                canMoveDown={menuState.index < messages.length - 1}
                onMoveUp={() => handleMoveMessageUp(menuState.index)}
                onMoveDown={() => handleMoveMessageDown(menuState.index)}
                onDuplicate={() => {
                  const clone: TikTokDMMessage = {
                    ...activeMsg,
                    id: `tt-msg-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
                  };
                  const next = [...messages];
                  next.splice(menuState.index + 1, 0, clone);
                  commitMessages(next);
                }}
                onToggleReadStatus={
                  activeIsMe
                    ? () => {
                        const order: TikTokDMMessageStatus[] = ['sent', 'delivered', 'seen', 'none'];
                        const cur = activeMsg.messageStatus || 'none';
                        const nextStatus = order[(order.indexOf(cur) + 1) % order.length];
                        const updated = messages.map((m, idx) =>
                          idx === menuState.index ? { ...m, messageStatus: nextStatus } : m
                        );
                        commitMessages(updated);
                      }
                    : undefined
                }
                readStatusLabel={`Status: ${activeMsg.messageStatus || (isId ? 'tidak ada' : 'none')}`}
                onDelete={() => {
                  handleDeleteMessage(menuState.index);
                  setMenuState(null);
                }}
              />
            );
          })()}

          {onChange && !isPip && (
            <ChatAddBottomSheet
              isOpen={isAddSheetOpen}
              onClose={() => setIsAddSheetOpen(false)}
              onAdd={handleAddFromSheet}
              onPickPhotoDirectly={() => galleryInputRef.current?.click()}
              theme={isDark ? 'dark' : 'light'}
              leftLabel={chatPartnerName?.trim() ? chatPartnerName : (isId ? 'Kamu' : 'You')}
              rightLabel={isId ? 'Saya' : 'Me'}
            />
          )}
        </div>

        {showWatermark && watermarkText && (
          <div
            className={`absolute bottom-1.5 right-3.5 text-[10px] font-mono tracking-wider pointer-events-none z-30 ${
              isDark ? 'text-neutral-600' : 'text-neutral-400'
            }`}
          >
            {watermarkText}
          </div>
        )}
      </div>
    </div>
  );
};
