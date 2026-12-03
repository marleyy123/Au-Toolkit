import React from 'react';
import { ArrowUp, Crop, Mic, Plus, X } from 'lucide-react';
import { IMessageChatData, IMessageItem } from '../../../types';
import { formatChatTime } from '../../../utils/chatTimeUtils';
import { ChatVoiceNoteDrawer } from '../../../components/ChatVoiceNoteDrawer';
import { LiveChatSendChooser } from '../../../components/LiveChatSendChooser';
import { stopCanvasDrag } from '../../../components/InlinePreviewControls';

interface IMessageComposerBarProps {
  data: IMessageChatData;
  isDark: boolean;
  isId: boolean;
  isLiquidGlass: boolean;
  currentAccent: string;
  sendButtonArrowColor: string;
  isLightAccent: boolean;
  stagedImages: string[];
  hasComposerImage: boolean;
  hasComposerText: boolean;
  showRightMusicIcon: boolean;
  showRightMicIcon: boolean;
  imageSize: number;
  groupMemberNames: string[];
  composerFileInputRef: React.RefObject<HTMLInputElement | null>;
  composerInputRef: React.RefObject<HTMLInputElement | null>;
  composerRowRef: React.RefObject<HTMLDivElement | null>;
  isComposerFocused: boolean;
  setIsComposerFocused: React.Dispatch<React.SetStateAction<boolean>>;
  isSendChooserOpen: boolean;
  setIsSendChooserOpen: React.Dispatch<React.SetStateAction<boolean>>;
  activeSendSide: 'incoming' | 'outgoing' | null;
  setActiveSendSide: React.Dispatch<React.SetStateAction<'incoming' | 'outgoing' | null>>;
  activeSendMember: string | null;
  setActiveSendMember: React.Dispatch<React.SetStateAction<string | null>>;
  draftSendTime: string;
  setDraftSendTime: React.Dispatch<React.SetStateAction<string>>;
  isVoiceDrawerOpen: boolean;
  setIsVoiceDrawerOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setIsAddSheetOpen: React.Dispatch<React.SetStateAction<boolean>>;
  handleComposerFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleAdjustComposerPhoto: (idx: number, imgUrl: string, e: React.MouseEvent) => void;
  handleRemoveComposerImage: (removeIdx: number, e: React.MouseEvent) => void;
  handleSendWithSide: (side: 'me' | 'them', memberOverride?: string) => void;
  handleTriggerSendChooser: (e?: React.MouseEvent | React.FormEvent) => void;
  handleSendButtonClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
  handleSendButtonDoubleClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onChange?: (updated: IMessageChatData) => void;
}

export const IMessageComposerBar: React.FC<IMessageComposerBarProps> = ({
  data,
  isDark,
  isId,
  isLiquidGlass,
  currentAccent,
  sendButtonArrowColor,
  isLightAccent,
  stagedImages,
  hasComposerImage,
  hasComposerText,
  showRightMusicIcon,
  showRightMicIcon,
  imageSize,
  groupMemberNames,
  composerFileInputRef,
  composerInputRef,
  composerRowRef,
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
  isVoiceDrawerOpen,
  setIsVoiceDrawerOpen,
  setIsAddSheetOpen,
  handleComposerFileChange,
  handleAdjustComposerPhoto,
  handleRemoveComposerImage,
  handleSendWithSide,
  handleTriggerSendChooser,
  handleSendButtonClick,
  handleSendButtonDoubleClick,
  onChange,
}) => {
  const {
    chatType = 'direct',
    messageText = '',
    messagePlaceholder = 'iMessage',
    composerImageSize,
    showCameraIcon = true,
    showPlusButton = true,
    showSendButton = true,
    messages = [],
  } = data;

  return (
    <div
      className={`w-full shrink-0 relative z-30 no-drag ${
        isLiquidGlass ? 'px-3 pt-1.5 pb-3' : 'px-3 pt-2 pb-2.5'
      }`}
      style={{
        background: isLiquidGlass
          ? isDark
            ? 'linear-gradient(to top, rgba(12, 12, 14, 0.72) 0%, rgba(12, 12, 14, 0.25) 65%, transparent 100%)'
            : 'linear-gradient(to top, rgba(255, 255, 255, 0.86) 0%, rgba(255, 255, 255, 0.35) 65%, transparent 100%)'
          : isDark
          ? '#000000'
          : '#FFFFFF',
      }}
    >
      <input
        ref={composerFileInputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={handleComposerFileChange}
        className="hidden"
        data-html2canvas-ignore="true"
      />

      <ChatVoiceNoteDrawer
        isOpen={isVoiceDrawerOpen && Boolean(onChange)}
        onClose={() => setIsVoiceDrawerOpen(false)}
        activeSide={activeSendSide}
        onSelectSide={(side) => {
          setActiveSendSide(side);
          if (side === 'outgoing') setActiveSendMember(null);
        }}
        sendTime={draftSendTime}
        onChangeSendTime={(val) => setDraftSendTime(val)}
        showTimePicker={false}
        isGroupChat={chatType === 'group'}
        groupMembers={groupMemberNames}
        activeSenderName={activeSendMember}
        onSelectGroupMember={(member) => {
          setActiveSendMember(member);
          setActiveSendSide('incoming');
        }}
        theme={isDark ? 'dark' : 'light'}
        accentColor={currentAccent}
        className="mb-2"
        onSendVoiceNote={({ side, duration, senderName }) => {
          if (!onChange) return;
          const targetSender: 'me' | 'them' = side === 'incoming' ? 'them' : 'me';
          setActiveSendSide(side);
          const vnMsg: IMessageItem = {
            id: `imsg-vn-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
            sender: targetSender,
            type: 'voice_note',
            voiceDuration: duration,
            ...(targetSender === 'them' && chatType === 'group' && senderName
              ? { senderName }
              : {}),
          };
          onChange({ ...data, messages: [...messages, vnMsg] });
        }}
      />

      <div className={`flex ${hasComposerImage ? 'items-end' : 'items-center'} gap-2.5 w-full`}>
        {isLiquidGlass ? (
          showPlusButton !== false && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                if (onChange) setIsAddSheetOpen(true);
              }}
              title={isId ? 'Tambah lampiran atau tipe pesan' : 'Add attachment or message type'}
              className="w-[42px] h-[42px] rounded-full shrink-0 flex items-center justify-center cursor-pointer transition-transform active:scale-95"
              style={{
                backgroundColor: isDark ? 'rgba(44, 44, 46, 0.76)' : 'rgba(255, 255, 255, 0.86)',
                border: isDark ? '1px solid rgba(255, 255, 255, 0.22)' : '1px solid rgba(0, 0, 0, 0.10)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                color: isDark ? '#FFFFFF' : '#1C1C1E',
                boxShadow: isDark
                  ? '0 4px 16px rgba(0,0,0,0.28), inset 0 1px 0 rgba(255,255,255,0.08)'
                  : '0 2px 10px rgba(0,0,0,0.07)',
              }}
            >
              <Plus className="w-[20px] h-[20px]" strokeWidth={2} />
            </button>
          )
        ) : (
          showCameraIcon !== false && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                if (onChange) setIsAddSheetOpen(true);
              }}
              title={isId ? 'Tambah lampiran atau tipe pesan' : 'Add attachment or message type'}
              className="w-[28px] h-[28px] flex items-center justify-center shrink-0 cursor-pointer hover:opacity-80 transition-opacity"
            >
              <svg width="23" height="23" viewBox="0 0 24 24" fill="none" className="shrink-0 block">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M 5 7 C 3.34 7 2 8.34 2 10 L 2 19 C 2 20.66 3.34 22 5 22 L 19 22 C 20.66 22 22 20.66 22 19 L 22 10 C 22 8.34 20.66 7 19 7 L 16.5 7 L 15.6 5.5 C 15.2 4.8 14.5 4.4 13.7 4.4 L 10.3 4.4 C 9.5 4.4 8.8 4.8 8.4 5.5 L 7.5 7 L 5 7 Z M 12 10.0 C 14.32 10.0 16.2 11.88 16.2 14.2 C 16.2 16.52 14.32 18.4 12 18.4 C 9.68 18.4 7.8 16.52 7.8 14.2 C 7.8 11.88 9.68 10.0 12 10.0 Z"
                  fill={isDark ? '#8E8E93' : '#8E8E93'}
                />
                <circle cx="12" cy="14.2" r="2.75" fill={isDark ? '#8E8E93' : '#8E8E93'} />
              </svg>
            </button>
          )
        )}

        {/* Composer Container */}
        <div
          className={`flex-1 min-w-0 transition-all ${
            isLiquidGlass
              ? hasComposerImage
                ? 'rounded-[24px] px-3 py-2.5'
                : 'rounded-full px-3.5 py-[6px]'
              : hasComposerImage
              ? 'rounded-[16px] px-2.5 py-1.5 border'
              : 'rounded-full px-2.5 py-[2px] border'
          }`}
          style={
            isLiquidGlass
              ? {
                  backgroundColor: isDark ? 'rgba(44, 44, 46, 0.76)' : 'rgba(255, 255, 255, 0.88)',
                  border: isDark ? '1px solid rgba(255, 255, 255, 0.22)' : '1px solid rgba(0, 0, 0, 0.12)',
                  backdropFilter: 'blur(20px)',
                  WebkitBackdropFilter: 'blur(20px)',
                  boxShadow: isDark
                    ? '0 4px 20px rgba(0,0,0,0.32), inset 0 1px 0 rgba(255,255,255,0.08)'
                    : '0 2px 12px rgba(0,0,0,0.06)',
                }
              : {
                  backgroundColor: isDark ? '#1C1C1E' : '#FFFFFF',
                  borderColor: isDark ? '#2C2C2E' : '#D1D1D6',
                }
          }
        >
          {/* Multi-Photo Attachment Strip Inside Composer */}
          {hasComposerImage && (() => {
            const stagedSize = Math.min(310, Math.max(80, Number(composerImageSize ?? imageSize ?? 235)));
            const singleMaxW = Math.min(270, Math.max(75, Math.round(stagedSize * 0.83)));
            const singleMaxH = Math.min(220, Math.max(65, Math.round(stagedSize * 0.64)));
            const multiCardW = Math.min(148, Math.max(60, Math.round(stagedSize * (stagedImages.length === 2 ? 0.5 : 0.44))));
            const multiCardH = Math.round(multiCardW * 1.18);
            return (
              <>
                {stagedImages.length === 1 ? (
                  <div
                    onClick={(e) => handleAdjustComposerPhoto(0, stagedImages[0], e)}
                    title={isId ? 'Klik untuk crop & atur rasio foto' : 'Click to crop & adjust photo'}
                    className={`relative inline-block rounded-[14px] overflow-hidden align-top cursor-pointer group ${
                      isDark ? 'bg-black/35' : 'bg-black/5'
                    }`}
                  >
                    <img
                      src={stagedImages[0]}
                      alt="Staged attachment"
                      referrerPolicy="no-referrer"
                      className="w-auto h-auto object-cover block"
                      style={{ maxWidth: `${singleMaxW}px`, maxHeight: `${singleMaxH}px` }}
                    />
                    <span
                      data-html2canvas-ignore="true"
                      data-export-ignore="true"
                      className="absolute bottom-1.5 left-1.5 px-1.5 py-0.5 rounded-full bg-black/75 text-white text-[9.5px] font-bold flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity print:hidden"
                    >
                      <Crop className="w-2.5 h-2.5" />
                      <span>Crop</span>
                    </span>
                    <button
                      type="button"
                      onClick={(e) => handleRemoveComposerImage(0, e)}
                      title={isId ? 'Hapus lampiran' : 'Remove attachment'}
                      className="absolute top-1.5 right-1.5 w-[24px] h-[24px] rounded-full flex items-center justify-center cursor-pointer transition-transform hover:scale-105 active:scale-95"
                      style={{
                        backgroundColor: 'rgba(24, 24, 26, 0.72)',
                        border: '1.5px solid rgba(255, 255, 255, 0.90)',
                        color: '#FFFFFF',
                      }}
                    >
                      <X className="w-[13px] h-[13px]" strokeWidth={2.3} />
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                    {stagedImages.map((imgUrl, imgIdx) => (
                      <div
                        key={imgIdx}
                        onClick={(e) => handleAdjustComposerPhoto(imgIdx, imgUrl, e)}
                        title={isId ? 'Klik untuk crop & atur rasio foto' : 'Click to crop & adjust photo'}
                        className={`relative shrink-0 rounded-[14px] overflow-hidden cursor-pointer group ${
                          isDark ? 'bg-black/35' : 'bg-black/5'
                        }`}
                      >
                        <img
                          src={imgUrl}
                          alt={`Attachment ${imgIdx + 1}`}
                          referrerPolicy="no-referrer"
                          className="object-cover block"
                          style={{ width: `${multiCardW}px`, height: `${multiCardH}px` }}
                        />
                        <span
                          data-html2canvas-ignore="true"
                          data-export-ignore="true"
                          className="absolute bottom-1.5 left-1.5 px-1.5 py-0.5 rounded-full bg-black/75 text-white text-[9.5px] font-bold flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity print:hidden"
                        >
                          <Crop className="w-2.5 h-2.5" />
                          <span>Crop</span>
                        </span>
                        <button
                          type="button"
                          onClick={(e) => handleRemoveComposerImage(imgIdx, e)}
                          title={isId ? 'Hapus foto' : 'Remove photo'}
                          className="absolute top-1.5 right-1.5 w-[22px] h-[22px] rounded-full flex items-center justify-center cursor-pointer transition-transform hover:scale-105 active:scale-95"
                          style={{
                            backgroundColor: 'rgba(24, 24, 26, 0.72)',
                            border: '1.5px solid rgba(255, 255, 255, 0.90)',
                            color: '#FFFFFF',
                          }}
                        >
                          <X className="w-[12px] h-[12px]" strokeWidth={2.3} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <div
                  className="w-full h-[1px] my-2"
                  style={{
                    backgroundColor: isDark ? 'rgba(255, 255, 255, 0.14)' : 'rgba(0, 0, 0, 0.08)',
                  }}
                />
              </>
            );
          })()}

          {/* Bottom Text Input + Right Action Button */}
          <div
            ref={composerRowRef}
            onClick={(e) => {
              if (!onChange) return;
              e.stopPropagation();
              setIsComposerFocused(true);
              setIsSendChooserOpen(true);
              requestAnimationFrame(() => composerInputRef.current?.focus());
            }}
            onDoubleClick={(e) => {
              if (!onChange) return;
              e.stopPropagation();
              setIsSendChooserOpen(true);
            }}
            className={`no-drag relative flex items-center justify-between gap-2 ${
              isLiquidGlass ? 'min-h-[28px]' : 'min-h-[22px]'
            }`}
          >
            <LiveChatSendChooser
              mode="you-me-time"
              isOpen={isSendChooserOpen}
              onClose={() => setIsSendChooserOpen(false)}
              onSendLeft={() => handleSendWithSide('them')}
              onSendRight={() => handleSendWithSide('me')}
              activeSide={activeSendSide}
              onSelectSide={(side) => {
                setActiveSendSide(side);
                if (side === 'outgoing') setActiveSendMember(null);
              }}
              sendTime={draftSendTime}
              onChangeSendTime={(val) => setDraftSendTime(val)}
              onConfirm={() => {
                setDraftSendTime((cur) => formatChatTime(cur, '12.00'));
                setIsSendChooserOpen(false);
                setIsComposerFocused(true);
                requestAnimationFrame(() => composerInputRef.current?.focus());
              }}
              theme={isDark ? 'dark' : 'light'}
              accentColor={currentAccent}
              composerRef={composerRowRef}
              isGroupChat={chatType === 'group'}
              groupMembers={groupMemberNames}
              activeSenderName={activeSendMember}
              onSelectGroupMember={(member) => {
                setActiveSendMember(member);
                setActiveSendSide('incoming');
              }}
            />
            <div
              className="flex-1 min-w-0 relative flex items-center cursor-text"
              onClick={(e) => {
                e.stopPropagation();
                setIsComposerFocused(true);
                if (onChange) setIsSendChooserOpen(true);
                requestAnimationFrame(() => composerInputRef.current?.focus());
              }}
            >
              {isComposerFocused ? (
                <input
                  ref={composerInputRef}
                  type="text"
                  value={messageText || ''}
                  placeholder={messagePlaceholder || 'iMessage'}
                  onChange={(e) => onChange?.({ ...data, messageText: e.target.value })}
                  onFocus={() => {
                    if (onChange) setIsSendChooserOpen(true);
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (onChange) setIsSendChooserOpen(true);
                  }}
                  onBlur={() => setIsComposerFocused(false)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleTriggerSendChooser();
                    } else if (e.key === 'Escape') {
                      setIsSendChooserOpen(false);
                    }
                  }}
                  className={`w-full bg-transparent outline-none leading-[1.3] tracking-[-0.2px] font-normal ${
                    isLiquidGlass ? 'text-[15px]' : 'text-[13px]'
                  }`}
                  style={{
                    color: isDark ? '#FFFFFF' : '#000000',
                    caretColor: currentAccent,
                  }}
                />
              ) : (
                <div className="w-full flex items-center min-h-[18px] select-none">
                  {hasComposerText ? (
                    <span
                      className={`${
                        isLiquidGlass ? 'text-[15px]' : 'text-[13px]'
                      } leading-[1.3] tracking-[-0.2px] font-normal break-words`}
                      style={{ color: isDark ? '#FFFFFF' : '#000000' }}
                    >
                      {messageText}
                    </span>
                  ) : (
                    <span
                      className={`${
                        isLiquidGlass ? 'text-[15px]' : 'text-[13px]'
                      } leading-[1.3] tracking-[-0.2px] font-normal inline-flex items-center`}
                      style={{
                        color: isDark ? 'rgba(255, 255, 255, 0.56)' : 'rgba(0, 0, 0, 0.42)',
                      }}
                    >
                      <span>{messagePlaceholder || 'iMessage'}</span>
                    </span>
                  )}
                </div>
              )}
            </div>

            {showSendButton !== false &&
              (showRightMusicIcon ? (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsComposerFocused(true);
                    if (onChange) setIsSendChooserOpen(true);
                    requestAnimationFrame(() => composerInputRef.current?.focus());
                  }}
                  title={isId ? 'Audio / gelombang musik (klik 2x untuk pilih Kamu / Saya & jam)' : 'Audio / Music waveform (double-click to set You / Me & time)'}
                  className={`${
                    isLiquidGlass ? 'w-[28px] h-[28px]' : 'w-[22px] h-[22px]'
                  } rounded-full flex items-center justify-center shrink-0 cursor-pointer transition-opacity hover:opacity-80`}
                  style={{
                    color: isDark ? 'rgba(255, 255, 255, 0.72)' : 'rgba(0, 0, 0, 0.45)',
                  }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    className={isLiquidGlass ? 'w-[18px] h-[18px]' : 'w-[14px] h-[14px]'}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  >
                    <line x1="4" y1="9.5" x2="4" y2="14.5" />
                    <line x1="8" y1="6.5" x2="8" y2="17.5" />
                    <line x1="12" y1="3.5" x2="12" y2="20.5" />
                    <line x1="16" y1="6.5" x2="16" y2="17.5" />
                    <line x1="20" y1="9.5" x2="20" y2="14.5" />
                  </svg>
                </button>
              ) : showRightMicIcon ? (
                <button
                  type="button"
                  onPointerDown={onChange ? stopCanvasDrag : undefined}
                  onMouseDown={onChange ? stopCanvasDrag : undefined}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (onChange) {
                      setIsSendChooserOpen(false);
                      setIsVoiceDrawerOpen((prev) => !prev);
                    }
                  }}
                  title={isId ? 'Kirim Pesan Suara (VN) • Pilih Kamu / Saya' : 'Send Voice Note (VN) • Choose You / Me'}
                  className={`${
                    isLiquidGlass ? 'w-[28px] h-[28px]' : 'w-[22px] h-[22px]'
                  } no-drag rounded-full flex items-center justify-center shrink-0 cursor-pointer transition-opacity hover:opacity-80`}
                  style={{
                    color: isDark ? 'rgba(255, 255, 255, 0.72)' : 'rgba(0, 0, 0, 0.45)',
                  }}
                >
                  <Mic className={isLiquidGlass ? 'w-[18px] h-[18px]' : 'w-[14px] h-[14px]'} strokeWidth={1.9} />
                </button>
              ) : (
                <div className="relative shrink-0">
                  <button
                    type="button"
                    onClick={handleSendButtonClick}
                    onDoubleClick={handleSendButtonDoubleClick}
                    title={
                      activeSendSide
                        ? isId
                          ? `Kirim (${activeSendSide === 'outgoing' ? 'Saya' : 'Kamu'} • ${formatChatTime(draftSendTime, '12.00')}) — klik 2x untuk ganti`
                          : `Send (${activeSendSide === 'outgoing' ? 'Me' : 'You'} • ${formatChatTime(draftSendTime, '12.00')}) — double-click to switch`
                        : isId
                        ? 'Klik 2x untuk pilih Kamu / Saya & jam'
                        : 'Double-click to choose You / Me & time'
                    }
                    className={`${
                      isLiquidGlass ? 'w-[34px] h-[28px]' : 'w-[22px] h-[22px]'
                    } rounded-full flex items-center justify-center shrink-0 cursor-pointer transition-all ${
                      isLightAccent ? 'hover:brightness-95' : 'hover:brightness-110'
                    } active:scale-95`}
                    style={{ backgroundColor: currentAccent, color: sendButtonArrowColor }}
                  >
                    <ArrowUp
                      className={isLiquidGlass ? 'w-[16px] h-[16px]' : 'w-[13px] h-[13px]'}
                      style={{ color: sendButtonArrowColor }}
                      strokeWidth={2.5}
                    />
                  </button>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

