import React from 'react';
import {
  TikTokDMConversation,
  TikTokDMData,
  TikTokDMMessage,
  TikTokDMMessageStatus,
} from '../../../types';
import { ImageUploader } from '../../../components/FormControls';
import { toHexForPicker } from '../../../utils/colorUtils';
import { renderIosEmojis } from '../../../utils/emojiUtils';
import {
  FormListItemCard,
  FORM_INPUT_CLS,
  FORM_TEXTAREA_CLS,
  FORM_SELECT_CLS,
  FORM_LABEL_CLS,
  FORM_SUBBOX_CLS,
  FORM_TOGGLE_CHIP_CLS,
} from '../../../components/FormSectionUI';
import { Ban, RefreshCw, X } from 'lucide-react';
import {
  extractVideoFrameAndDuration,
  generateVoiceBars,
} from '../../../utils/tiktokDmHelpers';

export interface GroupMemberChip {
  name: string;
  color: string;
  avatar?: string;
}

interface TikTokDMMessageCardProps {
  msg: TikTokDMMessage;
  idx: number;
  total: number;
  activeMessages: TikTokDMMessage[];
  safeData: TikTokDMData;
  isId: boolean;
  isGroupChat: boolean;
  groupSenderNameMode: 'auto' | 'on' | 'off';
  groupMemberChips: GroupMemberChip[];
  lastOutgoingIdx: number;
  isCollapsed: boolean;
  isSenderPanelOpen: boolean;
  onToggleCollapse: () => void;
  onToggleSenderPanel: (checked: boolean) => void;
  onUpdateMessage: (index: number, patch: Partial<TikTokDMMessage>) => void;
  onMoveMessage: (index: number, direction: 'up' | 'down') => void;
  onDeleteMessage: (index: number) => void;
  onUpdateActiveConv: (
    convPatch: Partial<TikTokDMConversation>,
    topPatch?: Partial<TikTokDMData>
  ) => void;
}

export const TikTokDMMessageCard: React.FC<TikTokDMMessageCardProps> = ({
  msg,
  idx,
  total,
  activeMessages,
  safeData,
  isId,
  isGroupChat,
  groupSenderNameMode,
  groupMemberChips,
  lastOutgoingIdx,
  isCollapsed,
  isSenderPanelOpen,
  onToggleCollapse,
  onToggleSenderPanel,
  onUpdateMessage,
  onMoveMessage,
  onDeleteMessage,
  onUpdateActiveConv,
}) => {
  const isMe = msg.sender === 'me';
  const isMetaOnly = msg.type === 'system' || msg.type === 'timestamp';
  const isLastOutgoing = idx === lastOutgoingIdx;

  const isSeenChecked =
    isMe &&
    (msg.showSeen !== undefined
      ? msg.showSeen
      : safeData.showSeenStatus === true && isLastOutgoing);
  const rawSeenVal =
    msg.seenText !== undefined && msg.seenText !== ''
      ? msg.seenText
      : safeData.seenText ?? '';
  const seenInputValue =
    rawSeenVal === 'Seen 56m ago' || rawSeenVal === 'Dilihat 56m lalu' ? '' : rawSeenVal;

  const summary = [
    isMetaOnly
      ? msg.type
      : isMe
      ? isId
        ? 'AKU'
        : 'ME'
      : isGroupChat && msg.senderName
      ? msg.senderName
      : isId
      ? 'KAMU'
      : 'YOU',
    msg.text ||
      msg.timestamp ||
      msg.caption ||
      msg.videoCreatorUsername ||
      msg.profileName ||
      (msg.mediaUrl ? '[Media]' : msg.type.replace('_', ' ')),
    msg.time,
  ]
    .filter(Boolean)
    .join(' · ');

  const hasReplyQuote = Boolean(msg.isReply || msg.replyText || msg.replySender);

  return (
    <FormListItemCard
      index={idx}
      total={total}
      isHighlighted={isMe && !isMetaOnly}
      isCollapsed={isCollapsed}
      onToggleCollapse={onToggleCollapse}
      collapsedSummary={summary}
      headerLeft={
        <div className="flex items-center gap-1.5 flex-wrap">
          {!isMetaOnly && (
            <span
              className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                isMe ? 'bg-purple-600 text-white' : 'bg-slate-700 text-white'
              }`}
            >
              {isMe
                ? isId
                  ? 'AKU (KANAN)'
                  : 'ME (RIGHT)'
                : isId
                ? 'KAMU (KIRI)'
                : 'YOU (LEFT)'}
            </span>
          )}
          <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-purple-500/15 text-purple-600 dark:text-purple-300 shrink-0">
            {msg.type.replace('_', ' ')}
          </span>
        </div>
      }
      extraActions={
        !isMetaOnly ? (
          <button
            type="button"
            onClick={() => onUpdateMessage(idx, { isRecalled: !msg.isRecalled })}
            className={`p-1 rounded transition-colors cursor-pointer ${
              msg.isRecalled
                ? 'text-rose-600 bg-rose-100 dark:bg-rose-950/60'
                : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
            }`}
            title={isId ? 'Tarik / Hapus Pesan' : 'Recall / Delete Message'}
          >
            <Ban className="w-3.5 h-3.5" />
          </button>
        ) : null
      }
    >
      {!isMetaOnly && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <div>
            <label className={FORM_LABEL_CLS}>{isId ? 'Tipe Pengirim' : 'Sender Type'}</label>
            <div className="flex rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 p-0.5">
              <button
                type="button"
                onClick={() => onUpdateMessage(idx, { sender: 'them' })}
                className={`flex-1 py-1 text-[11px] font-bold rounded-md transition-colors cursor-pointer ${
                  !isMe
                    ? 'bg-purple-600 text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-white/60 dark:hover:bg-slate-700'
                }`}
              >
                {isId ? 'KAMU (KIRI)' : 'YOU (LEFT)'}
              </button>
              <button
                type="button"
                onClick={() => onUpdateMessage(idx, { sender: 'me' })}
                className={`flex-1 py-1 text-[11px] font-bold rounded-md transition-colors cursor-pointer ${
                  isMe
                    ? 'bg-purple-600 text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-white/60 dark:hover:bg-slate-700'
                }`}
              >
                {isId ? 'AKU (KANAN)' : 'ME (RIGHT)'}
              </button>
            </div>
          </div>

          <div>
            <label className={FORM_LABEL_CLS}>{isId ? 'Waktu / Jam' : 'Timestamp'}</label>
            <input
              type="text"
              value={msg.time ?? ''}
              onChange={(e) => onUpdateMessage(idx, { time: e.target.value })}
              className={FORM_INPUT_CLS}
              placeholder={isId ? 'Hari ini 11:24' : 'Today 11:24 AM'}
            />
          </div>
        </div>
      )}

      {/* Group Chat Sender Details */}
      {!isMe && !isMetaOnly && isGroupChat && (() => {
        const isGroupSenderAutoActive = groupSenderNameMode !== 'off';
        const hasSenderName = Boolean(msg.senderName && msg.senderName.trim() !== '');
        const panelOpen =
          msg.senderNameMode === 'off'
            ? false
            : Boolean(
                isSenderPanelOpen ||
                  hasSenderName ||
                  msg.senderAvatar ||
                  isGroupSenderAutoActive
              );

        return (
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="inline-flex items-center space-x-1.5 cursor-pointer select-none px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-200/70 dark:hover:bg-slate-700 transition-colors">
                <input
                  type="checkbox"
                  checked={panelOpen}
                  onChange={(e) => {
                    const checked = e.target.checked;
                    onToggleSenderPanel(checked);
                    onUpdateMessage(idx, {
                      senderNameMode: checked ? 'inherit' : 'off',
                    });
                  }}
                  className="rounded text-purple-600 focus:ring-0 w-3.5 h-3.5 cursor-pointer accent-purple-600"
                />
                <span className="font-semibold text-[11px]">
                  {isId ? 'Nama Pengirim & PP' : 'Sender Name & PP'}
                </span>
              </label>
              {msg.senderName && (
                <span className="text-[11px] font-semibold text-purple-600 dark:text-purple-400 truncate max-w-[160px]">
                  {msg.senderName}
                </span>
              )}
            </div>

            {panelOpen && (
              <div className={`${FORM_SUBBOX_CLS} space-y-2.5`}>
                <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-2 items-end">
                  <div>
                    <label className="block text-[10.5px] font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      {isId ? 'Nama Pengirim' : 'Sender Name'}
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        value={msg.senderName || ''}
                        onChange={(e) => {
                          const nextName = e.target.value;
                          const matchedChip = groupMemberChips.find(
                            (c) => c.name.toLowerCase() === nextName.trim().toLowerCase()
                          );
                          onUpdateMessage(idx, {
                            senderName: nextName,
                            ...(matchedChip?.avatar && !msg.senderAvatar
                              ? { senderAvatar: matchedChip.avatar }
                              : {}),
                            ...(matchedChip?.color && !msg.senderColor
                              ? { senderColor: matchedChip.color }
                              : {}),
                          });
                        }}
                        placeholder={isId ? 'misal: Raka / Nadya' : 'e.g. Raka / Nadya'}
                        className={`${FORM_INPUT_CLS} pr-7`}
                      />
                      {msg.senderName && (
                        <button
                          type="button"
                          onClick={() => onUpdateMessage(idx, { senderName: '' })}
                          className="absolute right-1.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-0.5 cursor-pointer"
                          title={isId ? 'Hapus nama' : 'Clear name'}
                        >
                          <X className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10.5px] font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      {isId ? 'Warna Nama' : 'Name Color'}
                    </label>
                    <div className="flex items-center space-x-1.5">
                      <input
                        type="color"
                        value={toHexForPicker(msg.senderColor, '#8e8e8e')}
                        onChange={(e) =>
                          onUpdateMessage(idx, { senderColor: e.target.value })
                        }
                        className="w-7 h-7 rounded cursor-pointer border border-slate-300 dark:border-slate-600 p-0 shrink-0"
                      />
                      {msg.senderColor && (
                        <button
                          type="button"
                          onClick={() => onUpdateMessage(idx, { senderColor: '' })}
                          className="text-[10px] text-slate-500 hover:text-rose-500 font-medium cursor-pointer"
                          title={
                            isId ? 'Gunakan warna netral default' : 'Use default neutral color'
                          }
                        >
                          Reset
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                <ImageUploader
                  label={isId ? 'Foto Profil Pengirim (PP)' : 'Sender Profile Photo (PP)'}
                  value={msg.senderAvatar || ''}
                  onChange={(url) => onUpdateMessage(idx, { senderAvatar: url })}
                  onClear={() => onUpdateMessage(idx, { senderAvatar: '' })}
                  cropShape="round"
                  aspectHint="1:1"
                />

                {groupMemberChips.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1 pt-0.5">
                    <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 mr-0.5">
                      {isId ? 'Anggota:' : 'Members:'}
                    </span>
                    {groupMemberChips.map((chip) => {
                      const isCurrentChip =
                        (msg.senderName || '').trim().toLowerCase() ===
                        chip.name.toLowerCase();
                      return (
                        <button
                          key={chip.name}
                          type="button"
                          onClick={() =>
                            onUpdateMessage(idx, {
                              senderName: chip.name,
                              ...(chip.avatar ? { senderAvatar: chip.avatar } : {}),
                              senderColor: msg.senderColor || chip.color,
                              senderNameMode: 'inherit',
                            })
                          }
                          className={`px-2 py-0.5 rounded-md text-[10.5px] font-bold border transition-all cursor-pointer flex items-center gap-1 ${
                            isCurrentChip
                              ? 'bg-purple-600 text-white border-purple-600 shadow-2xs'
                              : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-purple-400'
                          }`}
                        >
                          {chip.avatar ? (
                            <img
                              src={chip.avatar}
                              alt=""
                              className="w-3.5 h-3.5 rounded-full object-cover shrink-0"
                            />
                          ) : (
                            <span
                              className="w-2 h-2 rounded-full shrink-0"
                              style={{
                                backgroundColor: isCurrentChip ? '#ffffff' : chip.color,
                              }}
                            />
                          )}
                          <span>{chip.name}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })()}

      {/* Location Details */}
      {msg.type === 'location' && (
        <div className={FORM_SUBBOX_CLS}>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
              {isId ? 'Mode Lokasi' : 'Location Mode'}
            </span>
            <div className="inline-flex rounded-lg p-0.5 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
              <button
                type="button"
                onClick={() => onUpdateMessage(idx, { locationType: 'pinned' })}
                className={`px-2 py-0.5 text-[10.5px] font-bold rounded-md cursor-pointer ${
                  (msg.locationType || 'pinned') === 'pinned'
                    ? 'bg-purple-600 text-white'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {isId ? 'Bagikan Lokasi' : 'Share Location'}
              </button>
              <button
                type="button"
                onClick={() => onUpdateMessage(idx, { locationType: 'live' })}
                className={`px-2 py-0.5 text-[10.5px] font-bold rounded-md cursor-pointer ${
                  msg.locationType === 'live'
                    ? 'bg-purple-600 text-white'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {isId ? 'Lokasi Terkini' : 'Live Location'}
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div>
              <label className="block text-[10px] font-semibold text-slate-600 dark:text-slate-400 mb-1">
                {msg.locationType === 'live'
                  ? isId
                    ? 'Judul Kartu (Opsional)'
                    : 'Card Title (Optional)'
                  : isId
                  ? 'Nama Lokasi'
                  : 'Location Name'}
              </label>
              <input
                type="text"
                value={msg.locationName || ''}
                onChange={(e) => onUpdateMessage(idx, { locationName: e.target.value })}
                placeholder={
                  msg.locationType === 'live'
                    ? isId
                      ? 'Lokasi terkini'
                      : 'Live location'
                    : 'Jakarta, Indonesia'
                }
                className={FORM_INPUT_CLS}
              />
            </div>
            <div>
              <label className="block text-[10px] font-semibold text-slate-600 dark:text-slate-400 mb-1">
                {msg.locationType === 'live'
                  ? isId
                    ? 'Berbagi Hingga (Opsional)'
                    : 'Sharing Until (Optional)'
                  : isId
                  ? 'Alamat / Subjudul'
                  : 'Address / Subtitle'}
              </label>
              <input
                type="text"
                value={
                  msg.locationType === 'live'
                    ? msg.locationUntil || ''
                    : msg.locationAddress || ''
                }
                onChange={(e) =>
                  onUpdateMessage(
                    idx,
                    msg.locationType === 'live'
                      ? { locationUntil: e.target.value }
                      : { locationAddress: e.target.value }
                  )
                }
                placeholder={
                  msg.locationType === 'live'
                    ? '12.15'
                    : isId
                    ? 'Lokasi disematkan'
                    : 'Pinned location'
                }
                className={FORM_INPUT_CLS}
              />
            </div>
          </div>
        </div>
      )}

      {/* View Once */}
      {msg.type === 'view_once' && (
        <div className={FORM_SUBBOX_CLS}>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
              {isId ? 'Status Sekali Lihat' : 'View Once Status'}
            </span>
            <label className="flex items-center gap-1.5 text-[11px] font-semibold cursor-pointer">
              <input
                type="checkbox"
                checked={Boolean(msg.viewOnceOpened)}
                onChange={(e) =>
                  onUpdateMessage(idx, {
                    viewOnceOpened: e.target.checked,
                    text: e.target.checked
                      ? isId
                        ? 'Dibuka'
                        : 'Opened'
                      : isId
                      ? 'Foto'
                      : 'Photo',
                  })
                }
                className="accent-purple-600"
              />
              <span>{isId ? 'Dibuka' : 'Opened'}</span>
            </label>
          </div>
        </div>
      )}

      {/* Document Details */}
      {msg.type === 'document' && (
        <div className={`${FORM_SUBBOX_CLS} grid grid-cols-1 sm:grid-cols-3 gap-2`}>
          <input
            type="text"
            value={msg.fileName || ''}
            onChange={(e) => onUpdateMessage(idx, { fileName: e.target.value })}
            placeholder={isId ? 'Dokumen.pdf' : 'Document.pdf'}
            className={FORM_INPUT_CLS}
          />
          <input
            type="text"
            value={msg.fileSize || ''}
            onChange={(e) => onUpdateMessage(idx, { fileSize: e.target.value })}
            placeholder="1.2 MB"
            className={FORM_INPUT_CLS}
          />
          <input
            type="text"
            value={msg.fileExtension || ''}
            onChange={(e) => onUpdateMessage(idx, { fileExtension: e.target.value })}
            placeholder="PDF"
            className={FORM_INPUT_CLS}
          />
        </div>
      )}

      {/* Voice Note */}
      {msg.type === 'voice' && (
        <div className={`${FORM_SUBBOX_CLS} grid grid-cols-1 sm:grid-cols-2 gap-3 items-end`}>
          <div>
            <label className="block text-[10.5px] font-semibold text-slate-700 dark:text-slate-300 mb-1">
              {isId ? 'Durasi Suara' : 'Voice Duration'}
            </label>
            <input
              type="text"
              value={msg.voiceDuration || ''}
              onChange={(e) => onUpdateMessage(idx, { voiceDuration: e.target.value })}
              className={FORM_INPUT_CLS}
              placeholder="0:12"
            />
          </div>
          <button
            type="button"
            onClick={() =>
              onUpdateMessage(idx, {
                voiceBars: generateVoiceBars(Date.now() + idx),
              })
            }
            className="py-1.5 px-3 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>{isId ? 'Acak Gelombang Suara' : 'Randomize Waveform'}</span>
          </button>
        </div>
      )}

      {/* Video Message */}
      {msg.type === 'video_message' && (
        <div className="space-y-2.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <ImageUploader
              label={isId ? 'Thumbnail Video' : 'Video Thumbnail'}
              value={msg.mediaUrl || ''}
              onChange={(url) => onUpdateMessage(idx, { mediaUrl: url })}
              initialAspect={3 / 4}
              aspectHint="3:4, 9:16"
            />
            <div className="space-y-2">
              <label className={FORM_LABEL_CLS}>
                {isId ? 'Unggah File Video' : 'Upload Video File'}
              </label>
              <input
                type="file"
                accept="video/*"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  e.target.value = '';
                  if (!file) return;
                  const { thumbnailUrl, durationText, videoUrl } =
                    await extractVideoFrameAndDuration(file);
                  onUpdateMessage(idx, {
                    videoUrl,
                    videoDuration: durationText,
                    ...(thumbnailUrl ? { mediaUrl: thumbnailUrl } : {}),
                  });
                }}
                className="block w-full text-xs text-slate-500 file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-purple-600 file:text-white hover:file:bg-purple-700 cursor-pointer"
              />
              <input
                type="text"
                value={msg.videoDuration || ''}
                onChange={(e) => onUpdateMessage(idx, { videoDuration: e.target.value })}
                className={FORM_INPUT_CLS}
                placeholder={isId ? 'Durasi mis. 0:14' : 'Duration e.g. 0:14'}
              />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <input
              type="text"
              value={msg.caption || ''}
              onChange={(e) => onUpdateMessage(idx, { caption: e.target.value })}
              className={FORM_INPUT_CLS}
              placeholder={isId ? 'Keterangan opsional...' : 'Optional caption...'}
            />
            <div>
              <span className="text-[11px] font-semibold block mb-1 text-slate-700 dark:text-slate-300">
                {isId ? 'Ukuran Video' : 'Video Size'} ({msg.mediaWidth || 205}px)
              </span>
              <input
                type="range"
                min={140}
                max={250}
                value={msg.mediaWidth || 205}
                onChange={(e) =>
                  onUpdateMessage(idx, {
                    mediaWidth: parseInt(e.target.value, 10),
                  })
                }
                className="w-full accent-purple-600 cursor-pointer"
              />
            </div>
          </div>
        </div>
      )}

      {/* TikTok Shared Video */}
      {msg.type === 'video' && (
        <div className="space-y-2.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <ImageUploader
              label={isId ? 'Thumbnail Video' : 'Video Thumbnail'}
              value={msg.videoThumbnail || ''}
              onChange={(url) => onUpdateMessage(idx, { videoThumbnail: url })}
              initialAspect={9 / 13}
              aspectHint="9:16"
            />
            <ImageUploader
              label={isId ? 'Avatar Kreator' : 'Creator Avatar'}
              value={msg.videoCreatorAvatar || ''}
              onChange={(url) => onUpdateMessage(idx, { videoCreatorAvatar: url })}
              initialAspect={1}
              aspectHint="1:1"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <input
              type="text"
              value={msg.videoCreatorUsername || ''}
              onChange={(e) => onUpdateMessage(idx, { videoCreatorUsername: e.target.value })}
              className={FORM_INPUT_CLS}
              placeholder="@creator"
            />
            <input
              type="text"
              value={msg.videoCaption || ''}
              onChange={(e) => onUpdateMessage(idx, { videoCaption: e.target.value })}
              placeholder={isId ? 'Caption video...' : 'Video caption...'}
              className={FORM_INPUT_CLS}
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <label className={FORM_TOGGLE_CHIP_CLS}>
              <input
                type="checkbox"
                checked={msg.showShareLabel !== false}
                onChange={(e) => onUpdateMessage(idx, { showShareLabel: e.target.checked })}
                className="rounded text-purple-600 accent-purple-600"
              />
              <span>{isId ? 'Tampilkan Label Bagikan' : 'Show Share Label'}</span>
            </label>
            {msg.showShareLabel !== false && (
              <input
                type="text"
                value={msg.shareLabel || ''}
                onChange={(e) => onUpdateMessage(idx, { shareLabel: e.target.value })}
                placeholder={
                  isId
                    ? 'Membagikan postingan ini sebagai tautan'
                    : 'Shared this post as a link'
                }
                className={`${FORM_INPUT_CLS} flex-1 min-w-[160px]`}
              />
            )}
          </div>
        </div>
      )}

      {/* TikTok Shared Profile */}
      {msg.type === 'profile' && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <input
            type="text"
            value={msg.profileName || ''}
            onChange={(e) => onUpdateMessage(idx, { profileName: e.target.value })}
            className={FORM_INPUT_CLS}
            placeholder={isId ? 'Nama Tampilan' : 'Display Name'}
          />
          <input
            type="text"
            value={msg.profileHandle || ''}
            onChange={(e) => onUpdateMessage(idx, { profileHandle: e.target.value })}
            className={FORM_INPUT_CLS}
            placeholder="@handle"
          />
          <ImageUploader
            label="Avatar"
            value={msg.profileAvatar || ''}
            onChange={(url) => onUpdateMessage(idx, { profileAvatar: url })}
            initialAspect={1}
            aspectHint="1:1"
          />
        </div>
      )}

      {/* Sticker / GIF */}
      {(msg.type === 'sticker' || msg.type === 'gif') && (
        <div className="space-y-2.5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onUpdateMessage(idx, { type: 'sticker' })}
              className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                msg.type === 'sticker'
                  ? 'bg-purple-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200'
              }`}
            >
              {isId ? 'Stiker' : 'Sticker'}
            </button>
            <button
              type="button"
              onClick={() => onUpdateMessage(idx, { type: 'gif' })}
              className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                msg.type === 'gif'
                  ? 'bg-purple-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200'
              }`}
            >
              GIF
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <ImageUploader
              label={
                msg.type === 'gif'
                  ? isId
                    ? 'Unggah GIF / Gambar'
                    : 'Upload GIF / Image'
                  : isId
                  ? 'Gambar Stiker'
                  : 'Sticker Image'
              }
              value={msg.mediaUrl || ''}
              onChange={(url) => onUpdateMessage(idx, { mediaUrl: url })}
              initialAspect={1}
              aspectHint="1:1"
            />
            <div className="space-y-2">
              <label className={FORM_LABEL_CLS}>
                {isId ? 'Teks Overlay Emoji / Meme' : 'Emoji / Meme Overlay Text'}
              </label>
              <input
                type="text"
                value={msg.text || ''}
                onChange={(e) => onUpdateMessage(idx, { text: e.target.value })}
                className={FORM_INPUT_CLS}
                placeholder={isId ? '🫶 atau TEKS...' : '🫶 or TEXT...'}
              />
              <label className={FORM_LABEL_CLS}>
                {isId ? 'Ukuran' : 'Size'} ({msg.mediaWidth || 148}px)
              </label>
              <input
                type="range"
                min={100}
                max={220}
                value={msg.mediaWidth || 148}
                onChange={(e) =>
                  onUpdateMessage(idx, {
                    mediaWidth: parseInt(e.target.value, 10),
                  })
                }
                className="w-full accent-purple-600 cursor-pointer"
              />
            </div>
          </div>
        </div>
      )}

      {/* Image */}
      {msg.type === 'image' && (
        <div className="space-y-2.5">
          <ImageUploader
            label={isId ? 'Foto' : 'Photo'}
            value={msg.mediaUrl || ''}
            onChange={(url) => onUpdateMessage(idx, { mediaUrl: url })}
            initialAspect={4 / 5}
            aspectHint="4:5, 1:1"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div>
              <label className={FORM_LABEL_CLS}>
                {isId ? 'Keterangan (Opsional)' : 'Caption (Optional)'}
              </label>
              <input
                type="text"
                value={msg.caption || ''}
                onChange={(e) => onUpdateMessage(idx, { caption: e.target.value })}
                className={FORM_INPUT_CLS}
                placeholder={isId ? 'Keterangan foto...' : 'Photo caption...'}
              />
            </div>
            <div>
              <div className="flex items-center justify-between">
                <label className={FORM_LABEL_CLS}>
                  {isId ? 'Lebar Tampilan' : 'Display Width'} (
                  {msg.mediaWidth ?? safeData.imageSize ?? 200}px)
                </label>
                {msg.mediaWidth !== undefined && (
                  <button
                    type="button"
                    onClick={() => onUpdateMessage(idx, { mediaWidth: undefined })}
                    className="text-[10px] font-semibold text-slate-400 hover:text-purple-600 cursor-pointer"
                  >
                    Reset
                  </button>
                )}
              </div>
              <input
                type="range"
                min={100}
                max={280}
                step={5}
                value={msg.mediaWidth ?? safeData.imageSize ?? 200}
                onChange={(e) =>
                  onUpdateMessage(idx, {
                    mediaWidth: parseInt(e.target.value, 10),
                  })
                }
                className="w-full accent-purple-600 mt-2 cursor-pointer"
              />
            </div>
          </div>
        </div>
      )}

      {/* System / Timestamp / Call / Deleted / Text */}
      {msg.type === 'system' && (
        <div>
          <label className={FORM_LABEL_CLS}>
            {isId ? 'Pemberitahuan Sistem' : 'System Notice'}
          </label>
          <input
            type="text"
            value={msg.text || ''}
            onChange={(e) => onUpdateMessage(idx, { text: e.target.value })}
            className={FORM_INPUT_CLS}
            placeholder={isId ? 'Cerita tidak tersedia.' : 'Story unavailable.'}
          />
        </div>
      )}

      {msg.type === 'timestamp' && (
        <div>
          <label className={FORM_LABEL_CLS}>
            {isId ? 'Pembatas Tanggal / Waktu' : 'Date / Time Divider'}
          </label>
          <input
            type="text"
            value={msg.timestamp || ''}
            onChange={(e) => onUpdateMessage(idx, { timestamp: e.target.value })}
            className={FORM_INPUT_CLS}
            placeholder={isId ? 'Hari ini 21:06' : 'Today 9:06 PM'}
          />
        </div>
      )}

      {(msg.type === 'call' ||
        msg.type === 'video_call' ||
        msg.type === 'missed_call' ||
        msg.type === 'missed_video_call' ||
        msg.type === 'deleted') && (
        <div>
          <label className={FORM_LABEL_CLS}>{isId ? 'Label / Teks' : 'Label / Text'}</label>
          <input
            type="text"
            value={msg.text || ''}
            onChange={(e) => onUpdateMessage(idx, { text: e.target.value })}
            placeholder={
              msg.type === 'deleted'
                ? isId
                  ? 'Pesan ini telah ditarik'
                  : 'This message was unsent'
                : isId
                ? 'Label / teks...'
                : 'Label / text...'
            }
            className={FORM_INPUT_CLS}
          />
        </div>
      )}

      {msg.type === 'text' && (
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className={FORM_LABEL_CLS}>{isId ? 'Teks Pesan' : 'Message Text'}</label>
            <div className="flex items-center gap-1 flex-wrap">
              {['❤️', '😂', '😮', '😍', '😢', '👏', '🔥', '✨', '👍', '🥹'].map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => onUpdateMessage(idx, { text: (msg.text || '') + emoji })}
                  className="hover:scale-125 transition-transform cursor-pointer px-0.5 text-xs inline-flex items-center"
                  title={isId ? `Sisipkan ${emoji}` : `Insert ${emoji}`}
                >
                  {renderIosEmojis(emoji)}
                </button>
              ))}
            </div>
          </div>
          <textarea
            rows={2}
            value={msg.text || ''}
            onChange={(e) => onUpdateMessage(idx, { text: e.target.value })}
            placeholder={isId ? 'Kirim pesan' : 'Send a message'}
            className={FORM_TEXTAREA_CLS}
          />
        </div>
      )}

      {/* Outgoing Status & Seen Status */}
      {isMe && !isMetaOnly && (
        <div className={`${FORM_SUBBOX_CLS} space-y-2`}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 items-center">
            <div>
              <label className="block text-[10.5px] font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {isId ? 'Status Pesan' : 'Message Status'}
              </label>
              <select
                value={msg.messageStatus || 'none'}
                onChange={(e) =>
                  onUpdateMessage(idx, {
                    messageStatus: e.target.value as TikTokDMMessageStatus,
                  })
                }
                className={FORM_SELECT_CLS}
              >
                <option value="none">{isId ? 'Tersembunyi' : 'Hidden'}</option>
                <option value="sent">{isId ? 'Terkirim' : 'Sent'}</option>
                <option value="delivered">{isId ? 'Tersampaikan' : 'Delivered'}</option>
                <option value="seen">{isId ? 'Dibaca' : 'Seen'}</option>
              </select>
            </div>

            <label className="flex items-center space-x-2 text-xs font-bold text-slate-800 dark:text-slate-200 cursor-pointer pt-4 sm:pt-5">
              <input
                type="checkbox"
                checked={isSeenChecked}
                onChange={(e) => onUpdateMessage(idx, { showSeen: e.target.checked })}
                className="rounded border-slate-300 dark:border-slate-600 text-purple-600 w-3.5 h-3.5 accent-purple-600 cursor-pointer"
              />
              <span>{isId ? 'Teks Dilihat (Seen)' : 'Show Seen Text'}</span>
            </label>
          </div>

          {isSeenChecked && (
            <input
              type="text"
              value={seenInputValue}
              onChange={(e) => {
                const val = e.target.value;
                const updatedMessages = activeMessages.map((m, mIdx) =>
                  mIdx === idx ? { ...m, showSeen: true, seenText: val } : m
                );
                onUpdateActiveConv({ messages: updatedMessages }, { seenText: val });
              }}
              placeholder={isId ? 'Dilihat 56m lalu' : 'Seen 56m ago'}
              className={FORM_INPUT_CLS}
            />
          )}
        </div>
      )}

      {/* Reaction Emoji Strip */}
      {!isMetaOnly && msg.type !== 'typing' && (
        <div className={FORM_SUBBOX_CLS}>
          <div className="flex items-center justify-between gap-1 flex-wrap">
            <label className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">
              {isId ? 'Reaksi Emoji:' : 'Reaction:'}
            </label>
            <div className="flex items-center gap-1 flex-wrap">
              {['❤️', '😂', '😮', '😍', '😢', '👏', '🔥'].map((emoji) => {
                const isSelected = msg.reactionEmoji === emoji;
                return (
                  <button
                    key={emoji}
                    type="button"
                    onClick={() =>
                      onUpdateMessage(idx, {
                        reactionEmoji: isSelected ? '' : emoji,
                      })
                    }
                    className={`px-2 py-0.5 text-xs rounded-full border transition-all cursor-pointer inline-flex items-center ${
                      isSelected
                        ? 'bg-purple-600/20 border-purple-500 font-bold scale-105'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    {renderIosEmojis(emoji)}
                  </button>
                );
              })}
              {msg.reactionEmoji && (
                <button
                  type="button"
                  onClick={() => onUpdateMessage(idx, { reactionEmoji: '' })}
                  className="text-[10px] text-rose-500 hover:text-rose-700 font-semibold ml-1 cursor-pointer"
                >
                  {isId ? 'Hapus' : 'Clear'}
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Reply Quote Box */}
      {!isMetaOnly && msg.type !== 'typing' && (
        <div className={FORM_SUBBOX_CLS}>
          <div className="flex items-center justify-between flex-wrap gap-1">
            <label className="text-[11px] font-bold text-slate-800 dark:text-slate-200">
              {isId ? 'Kotak Kutipan Balasan' : 'Reply Quote Box'}
            </label>
            {hasReplyQuote && (
              <button
                type="button"
                onClick={() =>
                  onUpdateMessage(idx, {
                    isReply: false,
                    replyToMessageId: '',
                    replyText: '',
                    replySender: '',
                  })
                }
                className="text-[10px] text-rose-500 hover:text-rose-700 font-semibold cursor-pointer"
              >
                {isId ? 'Hapus Balasan' : 'Clear Reply'}
              </button>
            )}
          </div>

          <div>
            <label className="block text-[10px] font-semibold text-slate-600 dark:text-slate-400 mb-1">
              {isId ? 'Pilih Pesan untuk Dibalas' : 'Pick Message to Reply'}
            </label>
            <select
              value={(() => {
                if (msg.replyToMessageId) {
                  const foundIdx = activeMessages.findIndex(
                    (m) => m.id === msg.replyToMessageId
                  );
                  if (foundIdx >= 0) return String(foundIdx);
                }
                if (msg.replyText) {
                  const foundIdx = activeMessages.findIndex(
                    (m, mIdx) =>
                      mIdx !== idx &&
                      (m.text === msg.replyText ||
                        (m.mediaUrl && msg.replyText?.includes('Photo')))
                  );
                  if (foundIdx >= 0) return String(foundIdx);
                }
                return '';
              })()}
              onChange={(e) => {
                const selectedIdx = parseInt(e.target.value, 10);
                if (!isNaN(selectedIdx) && activeMessages[selectedIdx]) {
                  const targetMsg = activeMessages[selectedIdx];
                  const replyText = targetMsg.text?.trim()
                    ? targetMsg.text
                    : targetMsg.mediaUrl
                    ? isId
                      ? '📷 Foto'
                      : '📷 Photo'
                    : '';
                  const isTargetMe = targetMsg.sender === 'me';
                  const senderLabel = isTargetMe
                    ? isId
                      ? 'Anda membalas'
                      : 'You replied'
                    : isId
                    ? 'Membalas Anda'
                    : 'Replied to you';
                  onUpdateMessage(idx, {
                    isReply: true,
                    replyToMessageId: targetMsg.id,
                    replyText,
                    replySender: senderLabel,
                  });
                } else {
                  onUpdateMessage(idx, {
                    isReply: false,
                    replyToMessageId: '',
                    replyText: '',
                    replySender: '',
                  });
                }
              }}
              className={FORM_SELECT_CLS}
            >
              <option value="" disabled hidden>
                {isId
                  ? '-- Pilih pesan dari obrolan ini --'
                  : '-- Select a message from this chat --'}
              </option>
              {activeMessages
                .map((m, mIdx) => ({ m, mIdx }))
                .filter(
                  ({ m, mIdx }) =>
                    mIdx !== idx && m.type !== 'system' && m.type !== 'timestamp'
                )
                .map(({ m, mIdx }) => {
                  const senderLabel =
                    m.sender === 'me'
                      ? isId
                        ? 'AKU (KANAN)'
                        : 'ME (RIGHT)'
                      : isId
                      ? 'KAMU (KIRI)'
                      : 'YOU (LEFT)';
                  const previewText =
                    m.text ||
                    (m.mediaUrl
                      ? isId
                        ? '[Foto]'
                        : '[Photo]'
                      : `${isId ? 'Pesan' : 'Message'} #${mIdx + 1}`);
                  return (
                    <option key={m.id || mIdx} value={mIdx}>
                      #{mIdx + 1} ({senderLabel}): {previewText.slice(0, 35)}
                    </option>
                  );
                })}
            </select>
          </div>

          {hasReplyQuote && (
            <div className="space-y-2 pt-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] font-semibold text-slate-600 dark:text-slate-400 mb-1">
                    {isId ? 'Header Balasan / Label Pengirim' : 'Reply Header / Sender Label'}
                  </label>
                  <input
                    type="text"
                    value={
                      msg.replySender === 'You replied' ||
                      msg.replySender === 'Replied to you' ||
                      msg.replySender === 'Anda membalas' ||
                      msg.replySender === 'Membalas Anda'
                        ? ''
                        : msg.replySender || ''
                    }
                    onChange={(e) =>
                      onUpdateMessage(idx, {
                        isReply: true,
                        replySender: e.target.value,
                      })
                    }
                    placeholder={
                      isMe
                        ? isId
                          ? 'Anda membalas'
                          : 'You replied'
                        : isId
                        ? 'Membalas Anda'
                        : 'Replied to you'
                    }
                    className={FORM_INPUT_CLS}
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-semibold text-slate-600 dark:text-slate-400 mb-1">
                    {isId ? 'Teks Pesan Dikutip' : 'Quoted Message Text'}
                  </label>
                  <input
                    type="text"
                    value={
                      msg.replyText === 'Message' || msg.replyText === 'Pesan'
                        ? ''
                        : msg.replyText || ''
                    }
                    onChange={(e) =>
                      onUpdateMessage(idx, {
                        isReply: true,
                        replyText: e.target.value,
                      })
                    }
                    placeholder={isId ? 'Pesan' : 'Message'}
                    className={FORM_INPUT_CLS}
                  />
                </div>
              </div>

              <div className="pt-1.5 border-t border-slate-200/70 dark:border-slate-700/70 space-y-1.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] font-semibold text-slate-600 dark:text-slate-400 mb-1">
                      {isId ? 'Warna Garis Vertikal' : 'Vertical Bar Color'}
                    </label>
                    <div className="flex items-center space-x-1.5">
                      <input
                        type="color"
                        value={toHexForPicker(msg.replyBarColor, '#888888')}
                        onChange={(e) =>
                          onUpdateMessage(idx, { replyBarColor: e.target.value })
                        }
                        className="w-6 h-6 rounded cursor-pointer border border-slate-300 dark:border-slate-600 p-0 shrink-0 bg-transparent"
                      />
                      <input
                        type="text"
                        value={msg.replyBarColor || ''}
                        onChange={(e) =>
                          onUpdateMessage(idx, { replyBarColor: e.target.value })
                        }
                        placeholder={isId ? 'Otomatis / Default' : 'Auto / Default'}
                        className={`${FORM_INPUT_CLS} font-mono text-[11px] py-1`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold text-slate-600 dark:text-slate-400 mb-1">
                      {isId ? 'Warna Teks Balasan' : 'Reply Sender Text Color'}
                    </label>
                    <div className="flex items-center space-x-1.5">
                      <input
                        type="color"
                        value={toHexForPicker(msg.replySenderColor, '#888888')}
                        onChange={(e) =>
                          onUpdateMessage(idx, { replySenderColor: e.target.value })
                        }
                        className="w-6 h-6 rounded cursor-pointer border border-slate-300 dark:border-slate-600 p-0 shrink-0 bg-transparent"
                      />
                      <input
                        type="text"
                        value={msg.replySenderColor || ''}
                        onChange={(e) =>
                          onUpdateMessage(idx, { replySenderColor: e.target.value })
                        }
                        placeholder={isId ? 'Otomatis / Default' : 'Auto / Default'}
                        className={`${FORM_INPUT_CLS} font-mono text-[11px] py-1`}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 pt-0.5 flex-wrap">
                  <span className="text-[10px] font-medium text-slate-600 dark:text-slate-400">
                    {isId ? 'Preset:' : 'Presets:'}
                  </span>
                  {[
                    { name: isId ? 'Abu-abu Netral' : 'Neutral Gray', hex: '#64748b' },
                    { name: isId ? 'Pink TikTok' : 'TikTok Pink', hex: '#FE2C55' },
                    { name: isId ? 'Biru TikTok' : 'TikTok Blue', hex: '#0095F6' },
                    { name: isId ? 'Ungu' : 'Purple', hex: '#8b5cf6' },
                    { name: 'Cyan', hex: '#20D5EC' },
                    { name: 'Amber', hex: '#f59e0b' },
                  ].map((preset) => (
                    <button
                      key={preset.hex}
                      type="button"
                      onClick={() =>
                        onUpdateMessage(idx, {
                          replyBarColor: preset.hex,
                          replySenderColor: preset.hex,
                        })
                      }
                      style={{ backgroundColor: preset.hex }}
                      className="w-4 h-4 rounded-full border border-black/20 hover:scale-125 transition-transform cursor-pointer"
                      title={preset.name}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </FormListItemCard>
  );
};
