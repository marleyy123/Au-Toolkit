import React from 'react';
import { TikTokDMData, TikTokDMMessage } from '../../../types';
import { Upload, Video, X } from 'lucide-react';
import { LiveChatSendChooser } from '../../../components/LiveChatSendChooser';
import { ChatVoiceNoteDrawer } from '../../../components/ChatVoiceNoteDrawer';
import { formatChatTime } from '../../../utils/chatTimeUtils';
import { renderFormattedTextWithAppleEmojis } from '../../../utils/emojiUtils';
import { generateVoiceBars } from '../../../utils/tiktokDmHelpers';
import { normalizeColor } from '../../../utils/colorUtils';
import {
  BUILTIN_STICKER_PACK,
  QUICK_EMOJIS,
  ResolvedTikTokDMTheme,
  TikTokCameraIcon,
  TikTokGalleryIcon,
  TikTokMicIcon,
  TikTokPlusCircleIcon,
  TikTokSendFilledIcon,
  TikTokStickerIcon,
  ensureReadableBubbleText,
} from './TikTokDMIcons';

export interface StagedTikTokMedia {
  type: 'image' | 'video_message' | 'gif' | 'sticker';
  mediaUrl: string;
  videoUrl?: string;
  videoDuration?: string;
  caption: string;
  mediaWidth: number;
}

interface TikTokDMComposerProps {
  safeData: TikTokDMData;
  theme: ResolvedTikTokDMTheme;
  isId: boolean;
  isPip: boolean;
  canEdit: boolean;
  scaleFont: (px: number) => string;
  draftMessageText: string;
  composerSender: 'me' | 'them';
  chatBubbleMeColor: string;
  isGroupChat: boolean;
  groupMemberNames: string[];
  stagedMedia: StagedTikTokMedia | null;
  setStagedMedia: (val: StagedTikTokMedia | null) => void;
  activePopover: null | 'attach' | 'emoji' | 'voice' | 'header-edit';
  setActivePopover: React.Dispatch<
    React.SetStateAction<null | 'attach' | 'emoji' | 'voice' | 'header-edit'>
  >;
  isSendChooserOpen: boolean;
  setIsSendChooserOpen: (val: boolean) => void;
  activeSendSide: 'incoming' | 'outgoing' | null;
  setActiveSendSide: (val: 'incoming' | 'outgoing' | null) => void;
  activeSendMember: string;
  setActiveSendMember: (val: string) => void;
  draftSendTime: string;
  setDraftSendTime: React.Dispatch<React.SetStateAction<string>>;
  composerTextareaRef: React.RefObject<HTMLTextAreaElement | null>;
  composerPillRef: React.RefObject<HTMLDivElement | null>;
  galleryInputRef: React.RefObject<HTMLInputElement | null>;
  stickerInputRef: React.RefObject<HTMLInputElement | null>;
  onEmitData: (next: TikTokDMData) => void;
  onAppendMessage: (
    msg: Partial<TikTokDMMessage> & { type: TikTokDMMessage['type'] },
    clearDraft?: boolean,
    senderOverride?: 'me' | 'them'
  ) => void;
  onSendDraftOrStaged: (senderOverride?: 'me' | 'them') => void;
  onSendButtonClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onSendButtonDoubleClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onOpenAddSheet: () => void;
}

export const TikTokDMComposer: React.FC<TikTokDMComposerProps> = ({
  safeData,
  theme,
  isId,
  isPip,
  canEdit,
  scaleFont,
  draftMessageText,
  composerSender,
  chatBubbleMeColor,
  isGroupChat,
  groupMemberNames,
  stagedMedia,
  setStagedMedia,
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
  galleryInputRef,
  stickerInputRef,
  onEmitData,
  onAppendMessage,
  onSendDraftOrStaged,
  onSendButtonClick,
  onSendButtonDoubleClick,
  onOpenAddSheet,
}) => {
  const {
    isDark,
    useCustom,
    outgoingBg,
    outgoingText,
    customHdrBg,
    customHdrText,
    customIcnColor,
    customPillBgVal,
    mutedText,
    pillSurface,
  } = theme;

  const isTypingDraft = Boolean(
    (draftMessageText && draftMessageText.trim() !== '') || stagedMedia
  );
  const activeSendBtnBg = useCustom
    ? chatBubbleMeColor
      ? normalizeColor(chatBubbleMeColor) || outgoingBg
      : customIcnColor || outgoingBg
    : '#FE2C55';
  const activeSendBtnIconColor = useCustom
    ? ensureReadableBubbleText(activeSendBtnBg, chatBubbleMeColor ? outgoingText : '#FFFFFF')
    : '#FFFFFF';

  return (
    <div
      style={{
        background: customHdrBg,
      }}
      className={`relative z-20 px-3 pb-3 pt-1.5 shrink-0 flex flex-col space-y-2 border-t ${
        customHdrBg
          ? isDark
            ? 'border-white/10'
            : 'border-black/10'
          : isDark
          ? 'bg-[#0E0E10] border-[#232327]'
          : 'bg-white border-[#EBECEF]'
      }`}
    >
      {/* Staged Media Preview Before Sending (Excluded from PNG Export) */}
      {stagedMedia && !isPip && (
        <div
          data-html2canvas-ignore="true"
          className={`p-2.5 rounded-2xl border flex items-center gap-2.5 ${
            isDark
              ? 'bg-[#18181B] border-neutral-800 text-white'
              : 'bg-slate-50 border-slate-200 text-slate-900'
          }`}
        >
          <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-black shrink-0">
            {stagedMedia.mediaUrl ? (
              <img
                src={stagedMedia.mediaUrl}
                alt="Preview"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-neutral-400">
                <Video className="w-5 h-5" />
              </div>
            )}
            {stagedMedia.type === 'video_message' && (
              <span className="absolute bottom-0.5 right-0.5 px-1 bg-black/75 text-white text-[9px] rounded">
                {stagedMedia.videoDuration || '0:12'}
              </span>
            )}
          </div>
          <div className="flex-1 min-w-0 space-y-1">
            <input
              type="text"
              value={stagedMedia.caption}
              onChange={(e) => setStagedMedia({ ...stagedMedia, caption: e.target.value })}
              placeholder={isId ? 'Keterangan opsional...' : 'Optional caption...'}
              className={`w-full px-2 py-1 rounded-lg border text-xs outline-none ${pillSurface}`}
            />
            <div className="flex items-center gap-2 text-[10.5px]">
              <span className={mutedText}>{isId ? 'Ukuran:' : 'Size:'}</span>
              <input
                type="range"
                min={130}
                max={250}
                value={stagedMedia.mediaWidth}
                onChange={(e) =>
                  setStagedMedia({
                    ...stagedMedia,
                    mediaWidth: parseInt(e.target.value, 10),
                  })
                }
                className="flex-1 accent-purple-600"
              />
            </div>
          </div>
          <button
            type="button"
            onClick={() => setStagedMedia(null)}
            className="p-1.5 text-neutral-400 hover:text-rose-500 cursor-pointer"
            title={isId ? 'Batal' : 'Cancel'}
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Voice Note Simulator Drawer */}
      {activePopover === 'voice' && !isPip && (
        <ChatVoiceNoteDrawer
          isOpen={true}
          onClose={() => setActivePopover(null)}
          activeSide={activeSendSide || (composerSender === 'them' ? 'incoming' : 'outgoing')}
          onSelectSide={(side) => {
            setActiveSendSide(side);
            onEmitData({ ...safeData, composerSender: side === 'incoming' ? 'them' : 'me' });
          }}
          sendTime={draftSendTime}
          onChangeSendTime={(val) => setDraftSendTime(val)}
          showTimePicker={true}
          isGroupChat={isGroupChat}
          groupMembers={groupMemberNames}
          activeSenderName={activeSendMember || null}
          onSelectGroupMember={(member) => {
            setActiveSendMember(member);
            setActiveSendSide('incoming');
            onEmitData({ ...safeData, composerSender: 'them' });
          }}
          theme={isDark ? 'dark' : 'light'}
          accentColor={useCustom ? customIcnColor || outgoingBg : '#FE2C55'}
          onSendVoiceNote={({ side, duration, time, senderName }) => {
            const targetSender: 'me' | 'them' = side === 'incoming' ? 'them' : 'me';
            setActiveSendSide(side);
            onEmitData({ ...safeData, composerSender: targetSender });
            onAppendMessage(
              {
                type: 'voice',
                voiceDuration: duration,
                voiceBars: generateVoiceBars(Date.now()),
                time: time && time !== '12.00' ? time : undefined,
                ...(senderName ? { senderName } : {}),
              },
              false,
              targetSender
            );
            setActivePopover(null);
          }}
        />
      )}

      {/* Emoji & Sticker Quick Drawer */}
      {activePopover === 'emoji' && !isPip && (
        <div
          data-html2canvas-ignore="true"
          className={`p-2.5 rounded-2xl border space-y-2 ${
            isDark
              ? 'bg-[#18181B] border-neutral-800 text-white'
              : 'bg-white border-slate-200 text-slate-900 shadow-lg'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider">
              {isId ? 'Emoji & Stiker' : 'Emoji & Stickers'}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => stickerInputRef.current?.click()}
                className="text-[11px] font-bold text-purple-500 hover:underline flex items-center gap-1 cursor-pointer"
              >
                <Upload className="w-3 h-3" />
                <span>{isId ? 'Unggah Stiker / GIF' : 'Upload Sticker / GIF'}</span>
              </button>
              <button
                type="button"
                onClick={() => setActivePopover(null)}
                className="text-neutral-400 hover:text-neutral-200 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-1">
            {QUICK_EMOJIS.map((em) => (
              <button
                key={em}
                type="button"
                onClick={() =>
                  onEmitData({
                    ...safeData,
                    draftMessageText: `${draftMessageText || ''}${em}`,
                  })
                }
                className="w-7 h-7 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 flex items-center justify-center text-base cursor-pointer"
              >
                {renderFormattedTextWithAppleEmojis(em)}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-6 gap-1.5 pt-1 border-t border-black/5 dark:border-white/10">
            {BUILTIN_STICKER_PACK.map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => {
                  onAppendMessage({
                    type: 'sticker',
                    text: st.emoji,
                    caption: st.label,
                    mediaWidth: 120,
                  });
                  setActivePopover(null);
                }}
                className={`py-1.5 rounded-xl border text-center cursor-pointer ${
                  isDark
                    ? 'bg-[#232328] border-neutral-700 hover:bg-neutral-700'
                    : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <span className="block text-base leading-none">{st.emoji}</span>
                <span className="block text-[8.5px] font-bold mt-0.5">{st.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Composer Row */}
      <div className="flex items-center space-x-2 pt-0.5">
        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={(e) => {
            e.stopPropagation();
            if (!isPip) galleryInputRef.current?.click();
          }}
          style={{ color: customIcnColor }}
          className={`w-7 h-7 flex items-center justify-center hover:opacity-75 transition-opacity cursor-pointer shrink-0 ${
            !customIcnColor ? (isDark ? 'text-white' : 'text-[#161823]') : ''
          }`}
          title={isId ? 'Kamera / Kirim Foto' : 'Camera / Send Photo'}
        >
          <TikTokCameraIcon className="w-[22px] h-[22px]" />
        </button>

        <div
          ref={composerPillRef}
          onClick={(e) => {
            if (isPip || !canEdit) return;
            e.stopPropagation();
            setIsSendChooserOpen(true);
            composerTextareaRef.current?.focus();
          }}
          onDoubleClick={(e) => {
            if (isPip || !canEdit) return;
            e.stopPropagation();
            setIsSendChooserOpen(true);
          }}
          style={
            customPillBgVal
              ? { background: customPillBgVal, borderColor: 'transparent', color: customHdrText }
              : undefined
          }
          className={`no-drag relative flex-1 rounded-full pl-3.5 pr-1.5 h-[38px] min-h-[38px] flex items-center justify-between border min-w-0 cursor-text ${
            !customPillBgVal ? pillSurface : ''
          }`}
        >
          <LiveChatSendChooser
            mode="you-me-time"
            isOpen={isSendChooserOpen}
            onClose={() => setIsSendChooserOpen(false)}
            onSendLeft={() => {
              onEmitData({ ...safeData, composerSender: 'them' });
              onSendDraftOrStaged('them');
            }}
            onSendRight={() => {
              onEmitData({ ...safeData, composerSender: 'me' });
              onSendDraftOrStaged('me');
            }}
            activeSide={activeSendSide}
            onSelectSide={(side) => {
              setActiveSendSide(side);
              onEmitData({
                ...safeData,
                composerSender: side === 'incoming' ? 'them' : 'me',
              });
            }}
            sendTime={draftSendTime}
            onChangeSendTime={(val) => setDraftSendTime(val)}
            onConfirm={() => {
              setDraftSendTime((cur) => formatChatTime(cur, '12.00'));
              setIsSendChooserOpen(false);
              requestAnimationFrame(() => composerTextareaRef.current?.focus());
            }}
            isGroupChat={isGroupChat}
            groupMembers={groupMemberNames}
            activeSenderName={activeSendMember || null}
            onSelectGroupMember={(memberName) => {
              setActiveSendMember(memberName);
              setActiveSendSide('incoming');
              onEmitData({ ...safeData, composerSender: 'them' });
            }}
            theme={isDark ? 'dark' : 'light'}
            accentColor={useCustom ? customIcnColor || outgoingBg : '#FE2C55'}
            composerRef={composerPillRef}
          />

          <input
            ref={composerTextareaRef as unknown as React.RefObject<HTMLInputElement | null>}
            type="text"
            value={draftMessageText || ''}
            onChange={(e) => onEmitData({ ...safeData, draftMessageText: e.target.value })}
            onFocus={() => {
              if (!isPip) {
                setIsSendChooserOpen(true);
              }
            }}
            onClick={(e) => {
              e.stopPropagation();
              if (!isPip) {
                setIsSendChooserOpen(true);
              }
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                if ((draftMessageText && draftMessageText.trim() !== '') || stagedMedia) {
                  if (activeSendSide) {
                    const side: 'me' | 'them' =
                      activeSendSide === 'incoming' ? 'them' : 'me';
                    onEmitData({ ...safeData, composerSender: side });
                    onSendDraftOrStaged(side);
                  } else {
                    setIsSendChooserOpen(true);
                  }
                }
              } else if (e.key === 'Escape') {
                setIsSendChooserOpen(false);
              }
            }}
            placeholder={isId ? 'Kirim pesan...' : 'Send a message...'}
            style={{
              fontSize: scaleFont(13.5),
              color: customHdrText || (isDark ? '#FFFFFF' : '#161823'),
            }}
            className={`w-full bg-transparent border-0 outline-none leading-none py-0.5 m-0 p-0 font-normal focus:ring-0 ${
              isDark ? 'placeholder:text-white/45' : 'placeholder:text-neutral-500/75'
            }`}
          />

          <div
            style={{ color: customIcnColor }}
            className={`flex items-center space-x-2 ml-2 shrink-0 ${
              !customIcnColor ? (isDark ? 'text-neutral-300' : 'text-[#161823]') : ''
            }`}
          >
            {isTypingDraft ? (
              <>
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (!isPip) {
                      setActivePopover((cur) => (cur === 'emoji' ? null : 'emoji'));
                    }
                  }}
                  className="hover:opacity-75 transition-opacity cursor-pointer flex items-center justify-center"
                  title={isId ? 'Stiker & Emoji' : 'Stickers & Emoji'}
                >
                  <TikTokStickerIcon className="w-[20px] h-[20px]" />
                </button>

                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={onSendButtonClick}
                  onDoubleClick={onSendButtonDoubleClick}
                  style={{
                    background: activeSendBtnBg,
                    color: activeSendBtnIconColor,
                  }}
                  className="w-[26px] h-[26px] rounded-full flex items-center justify-center transition-all hover:brightness-110 active:scale-95 cursor-pointer shrink-0 shadow-xs"
                  title={
                    activeSendSide
                      ? isId
                        ? `Kirim (${activeSendSide === 'outgoing' ? 'Saya' : 'Kamu'} • ${formatChatTime(draftSendTime, '12.00')}) — klik 2x untuk ganti`
                        : `Send (${activeSendSide === 'outgoing' ? 'Me' : 'You'} • ${formatChatTime(draftSendTime, '12.00')}) — double-click to switch`
                      : isId
                      ? 'Kirim (klik 2x untuk pilih Kamu / Saya & waktu)'
                      : 'Send (double-click to choose You / Me & time)'
                  }
                >
                  <TikTokSendFilledIcon className="w-3.5 h-3.5 -translate-x-[0.5px]" />
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (!isPip) {
                      setActivePopover((cur) => (cur === 'voice' ? null : 'voice'));
                    }
                  }}
                  className="hover:opacity-75 transition-opacity cursor-pointer flex items-center justify-center"
                  title={isId ? 'Pesan Suara' : 'Voice Message'}
                >
                  <TikTokMicIcon className="w-[20px] h-[20px]" />
                </button>

                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (!isPip) galleryInputRef.current?.click();
                  }}
                  className="hover:opacity-75 transition-opacity cursor-pointer flex items-center justify-center"
                  title={isId ? 'Galeri Foto / GIF' : 'Gallery Photo / GIF'}
                >
                  <TikTokGalleryIcon className="w-[20px] h-[20px]" />
                </button>

                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (!isPip) {
                      setActivePopover((cur) => (cur === 'emoji' ? null : 'emoji'));
                    }
                  }}
                  className="hover:opacity-75 transition-opacity cursor-pointer flex items-center justify-center"
                  title={isId ? 'Stiker & Emoji' : 'Stickers & Emoji'}
                >
                  <TikTokStickerIcon className="w-[20px] h-[20px]" />
                </button>

                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (!isPip && canEdit) {
                      setActivePopover(null);
                      onOpenAddSheet();
                    }
                  }}
                  className="hover:opacity-75 transition-opacity cursor-pointer flex items-center justify-center shrink-0"
                  title={isId ? 'Tambah lampiran atau jenis pesan' : 'Add attachment or message type'}
                >
                  <TikTokPlusCircleIcon className="w-[21px] h-[21px]" />
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
