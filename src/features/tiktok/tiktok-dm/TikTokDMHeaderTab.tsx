import React from 'react';
import { TikTokDMConversation, TikTokDMData, TikTokDMMessage } from '../../../types';
import { ImageUploader } from '../../../components/FormControls';
import { renderIosEmojis } from '../../../utils/emojiUtils';
import {
  FormSectionCard,
  FORM_INPUT_CLS,
  FORM_SELECT_CLS,
  FORM_LABEL_CLS,
  FORM_SUBBOX_CLS,
  FORM_TOGGLE_CHIP_CLS,
} from '../../../components/FormSectionUI';
import { MessageSquare, Users } from 'lucide-react';

interface TikTokDMHeaderTabProps {
  safeData: TikTokDMData;
  activeConversation: TikTokDMConversation;
  activeMessages: TikTokDMMessage[];
  lastOutgoingIdx: number;
  isId: boolean;
  isGroupChat: boolean;
  groupMembersStr: string;
  groupAvatars: string[];
  groupSenderNameMode: 'auto' | 'on' | 'off';
  verifiedValue: TikTokDMData['verified'];
  onUpdateField: <K extends keyof TikTokDMData>(field: K, value: TikTokDMData[K]) => void;
  onUpdateActiveConv: (
    convPatch: Partial<TikTokDMConversation>,
    topPatch?: Partial<TikTokDMData>
  ) => void;
}

export const TikTokDMHeaderTab: React.FC<TikTokDMHeaderTabProps> = ({
  safeData,
  activeConversation,
  activeMessages,
  lastOutgoingIdx,
  isId,
  isGroupChat,
  groupMembersStr,
  groupAvatars,
  groupSenderNameMode,
  verifiedValue,
  onUpdateField,
  onUpdateActiveConv,
}) => {
  return (
    <div className="space-y-4">
      <FormSectionCard
        title={isId ? 'Pengaturan Akun Direct Message' : 'Direct Message Account Settings'}
        icon={<MessageSquare className="w-3.5 h-3.5" />}
      >
        <div className={isGroupChat ? 'space-y-3' : 'grid grid-cols-1 sm:grid-cols-2 gap-3'}>
          {!isGroupChat && (
            <div>
              <label className={FORM_LABEL_CLS}>
                {isId ? 'Nama Pengguna' : 'Username'}
              </label>
              <input
                type="text"
                value={activeConversation.partnerUsername || ''}
                onChange={(e) => onUpdateActiveConv({ partnerUsername: e.target.value })}
                placeholder="@username"
                className={FORM_INPUT_CLS}
              />
            </div>
          )}

          <div>
            <label className={FORM_LABEL_CLS}>
              {isGroupChat
                ? isId
                  ? 'Nama Grup (GC)'
                  : 'Group Name'
                : isId
                ? 'Nama Tampilan'
                : 'Display Name'}
            </label>
            <input
              type="text"
              value={activeConversation.partnerName || ''}
              onChange={(e) => onUpdateActiveConv({ partnerName: e.target.value })}
              placeholder={
                isGroupChat
                  ? isId
                    ? 'Nama Grup'
                    : 'Group Name'
                  : isId
                  ? 'Nama Tampilan'
                  : 'Display Name'
              }
              className={FORM_INPUT_CLS}
            />
          </div>

          {isGroupChat && (
            <div>
              <label className={FORM_LABEL_CLS}>
                {isId ? 'Daftar Anggota Grup' : 'Group Members List'}
              </label>
              <input
                type="text"
                value={groupMembersStr}
                onChange={(e) => onUpdateActiveConv({ groupMembers: e.target.value })}
                placeholder={isId ? 'contoh: Raka, Nadya, Bima' : 'e.g. Raka, Nadya, Bima'}
                className={FORM_INPUT_CLS}
              />
            </div>
          )}
        </div>

        {/* Profile Picture */}
        {isGroupChat ? (
          <ImageUploader
            label={isId ? 'Foto Profil Grup' : 'Group Profile Picture'}
            value={groupAvatars[0] || activeConversation.partnerAvatar || ''}
            onChange={(url) => {
              onUpdateActiveConv({
                partnerAvatar: url,
                groupAvatars: [url],
                groupAvatarLayout: 'single',
              });
            }}
            onClear={() => {
              onUpdateActiveConv({
                partnerAvatar: '',
                groupAvatars: [],
                groupAvatarLayout: 'single',
              });
            }}
            cropShape="round"
            aspectHint="1:1"
          />
        ) : (
          <ImageUploader
            label={isId ? 'Foto Profil Header' : 'Header Profile Picture'}
            value={activeConversation.partnerAvatar || ''}
            onChange={(url) => onUpdateActiveConv({ partnerAvatar: url })}
            onClear={() => onUpdateActiveConv({ partnerAvatar: '' })}
            cropShape="round"
            aspectHint="1:1"
          />
        )}

        <div>
          <label className={FORM_LABEL_CLS}>
            {isId ? 'Lencana Terverifikasi' : 'Verified Badge'}
          </label>
          <select
            value={verifiedValue === 'none' || !verifiedValue ? 'none' : 'blue'}
            onChange={(e) =>
              onUpdateActiveConv({
                verified: e.target.value as TikTokDMData['verified'],
              })
            }
            className={FORM_SELECT_CLS}
          >
            <option value="none">{isId ? 'Tidak Ada' : 'None'}</option>
            <option value="blue">{isId ? 'Centang Biru TikTok' : 'TikTok Blue Verified'}</option>
          </select>
        </div>

        {/* Active Status */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <label className={FORM_TOGGLE_CHIP_CLS}>
                <input
                  type="checkbox"
                  checked={activeConversation.isOnline ?? true}
                  onChange={(e) => onUpdateActiveConv({ isOnline: e.target.checked })}
                  className="rounded border-slate-300 text-purple-600 accent-purple-600"
                />
                <span>
                  {isId ? 'Status Aktif (Titik Hijau)' : 'Active Status (Green Dot)'}
                </span>
              </label>
              <label className={FORM_TOGGLE_CHIP_CLS}>
                <input
                  type="checkbox"
                  checked={safeData.showPartnerStatus ?? true}
                  onChange={(e) => onUpdateField('showPartnerStatus', e.target.checked)}
                  className="rounded border-slate-300 text-purple-600 accent-purple-600"
                />
                <span>{isId ? 'Tampilkan Status' : 'Show Status'}</span>
              </label>
              <label className={FORM_TOGGLE_CHIP_CLS}>
                <input
                  type="checkbox"
                  checked={safeData.showVoiceCallButton ?? true}
                  onChange={(e) => onUpdateField('showVoiceCallButton', e.target.checked)}
                  className="rounded border-slate-300 text-purple-600 accent-purple-600"
                />
                <span>{isId ? 'Ikon Telepon' : 'Phone Icon'}</span>
              </label>
            </div>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              {isId ? 'Sub-teks Header' : 'Header Sub-text'}
            </span>
          </div>

          <input
            type="text"
            value={activeConversation.partnerStatus || ''}
            onChange={(e) => onUpdateActiveConv({ partnerStatus: e.target.value })}
            placeholder={
              isId ? 'misal: Sedang aktif, Aktif 2j lalu' : 'e.g. Active now, Active 2h ago'
            }
            className={FORM_INPUT_CLS}
          />

          <div className="flex items-center gap-1.5 flex-wrap">
            {[
              { en: 'Active now', id: 'Sedang aktif' },
              { en: 'Active 15m ago', id: 'Aktif 15m lalu' },
              { en: 'Active 1h ago', id: 'Aktif 1j lalu' },
              { en: 'Active 2h ago', id: 'Aktif 2j lalu' },
              { en: 'Active yesterday', id: 'Aktif kemarin' },
            ].map((status) => {
              const statusVal = isId ? status.id : status.en;
              const isActive =
                activeConversation.partnerStatus === status.en ||
                activeConversation.partnerStatus === status.id;
              return (
                <button
                  key={status.en}
                  type="button"
                  onClick={() =>
                    onUpdateActiveConv({
                      isOnline: status.en === 'Active now',
                      partnerStatus: statusVal,
                    })
                  }
                  className={`px-2 py-0.5 text-[10.5px] font-medium rounded-md border transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-200 border-purple-300 dark:border-purple-700'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                  }`}
                >
                  {statusVal}
                </button>
              );
            })}
          </div>
        </div>

        {/* Profile Card at Top */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <label className={FORM_TOGGLE_CHIP_CLS}>
              <input
                type="checkbox"
                checked={safeData.showProfileCard === true}
                onChange={(e) => onUpdateField('showProfileCard', e.target.checked)}
                className="rounded border-slate-300 text-purple-600 accent-purple-600"
              />
              <span>
                {isId
                  ? 'Tampilkan Kartu Profil di Atas Obrolan'
                  : 'Show Profile Card at Top of Chat Feed'}
              </span>
            </label>
          </div>

          {safeData.showProfileCard === true && (
            <div className={FORM_SUBBOX_CLS}>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className={FORM_LABEL_CLS}>
                    {isId ? 'Mengikuti' : 'Following'}
                  </label>
                  <input
                    type="text"
                    value={safeData.followingCount || ''}
                    onChange={(e) => onUpdateField('followingCount', e.target.value)}
                    placeholder="184"
                    className={FORM_INPUT_CLS}
                  />
                </div>
                <div>
                  <label className={FORM_LABEL_CLS}>
                    {isId ? 'Pengikut' : 'Followers'}
                  </label>
                  <input
                    type="text"
                    value={safeData.followersCount || ''}
                    onChange={(e) => onUpdateField('followersCount', e.target.value)}
                    placeholder="12.4K"
                    className={FORM_INPUT_CLS}
                  />
                </div>
                <div>
                  <label className={FORM_LABEL_CLS}>{isId ? 'Suka' : 'Likes'}</label>
                  <input
                    type="text"
                    value={safeData.likesCount || ''}
                    onChange={(e) => onUpdateField('likesCount', e.target.value)}
                    placeholder="185K"
                    className={FORM_INPUT_CLS}
                  />
                </div>
              </div>

              <div>
                <label className={FORM_LABEL_CLS}>
                  {isId ? 'Subjudul Status Hubungan' : 'Relationship Status Subtitle'}
                </label>
                <input
                  type="text"
                  value={safeData.profileSubtitle || ''}
                  onChange={(e) => onUpdateField('profileSubtitle', e.target.value)}
                  placeholder={
                    isId
                      ? 'Anda saling mengikuti di TikTok'
                      : 'You follow each other on TikTok'
                  }
                  className={FORM_INPUT_CLS}
                />
              </div>
            </div>
          )}
        </div>
      </FormSectionCard>

      <FormSectionCard
        title={isId ? 'Mode Chat, Draf & Status Dilihat' : 'Chat Modes, Draft & Seen Status'}
        icon={<Users className="w-3.5 h-3.5" />}
      >
        {/* Group Chat Mode */}
        <div className="space-y-2">
          <div className="flex flex-wrap gap-2">
            <label className={FORM_TOGGLE_CHIP_CLS}>
              <input
                type="checkbox"
                checked={isGroupChat}
                onChange={(e) => onUpdateActiveConv({ isGroupChat: e.target.checked })}
                className="rounded border-slate-300 text-purple-600 w-3.5 h-3.5 accent-purple-600"
              />
              <span className="flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-purple-600" />
                <span>{isId ? 'Mode Grup Chat' : 'Group Chat Mode'}</span>
              </span>
            </label>
          </div>

          {isGroupChat && (
            <div className={`${FORM_SUBBOX_CLS} space-y-2.5`}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 items-center">
                <div>
                  <label className="text-[11px] font-bold text-slate-700 dark:text-slate-200 block mb-0.5">
                    {isId ? 'Tampilan Nama Pengirim' : 'Sender Name Display'}
                  </label>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-snug">
                    {groupSenderNameMode === 'auto'
                      ? isId
                        ? 'Otomatis: sembunyikan nama berulang dari pengirim yang sama'
                        : 'Auto: hides repeated names on consecutive bubbles from the same sender'
                      : groupSenderNameMode === 'on'
                      ? isId
                        ? 'Aktif: tampilkan nama pengirim di setiap pesan masuk'
                        : 'On: shows sender name on every incoming message'
                      : isId
                      ? 'Nonaktif: sembunyikan nama pengirim di semua pesan masuk'
                      : 'Off: hides sender names on all incoming messages'}
                  </p>
                </div>
                <select
                  value={groupSenderNameMode}
                  onChange={(e) =>
                    onUpdateActiveConv({
                      groupSenderNameMode: e.target.value as 'auto' | 'on' | 'off',
                    })
                  }
                  className={FORM_SELECT_CLS}
                >
                  <option value="auto">
                    {isId ? 'Otomatis (Pengelompokan Pintar)' : 'Auto (Smart Grouping)'}
                  </option>
                  <option value="on">
                    {isId ? 'Aktif (Selalu Tampilkan)' : 'On (Always Show)'}
                  </option>
                  <option value="off">
                    {isId ? 'Nonaktif (Sembunyikan Semua)' : 'Off (Hide All)'}
                  </option>
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Draft Input */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center justify-between mb-1">
            <label className={FORM_LABEL_CLS}>
              {isId
                ? 'Teks Draf / Placeholder (Kirim pesan...)'
                : 'Draft / Placeholder Text (Send a message...)'}
            </label>
            <div className="flex items-center gap-1">
              {['❤️', '😂', '🔥', '✨', '💬'].map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => {
                    const currentDraft = safeData.draftMessageText ?? '';
                    onUpdateField(
                      'draftMessageText',
                      currentDraft ? `${currentDraft} ${emoji}` : emoji
                    );
                  }}
                  className="hover:scale-125 transition-transform cursor-pointer px-0.5 text-xs inline-flex items-center"
                  title={isId ? `Sisipkan ${emoji}` : `Insert ${emoji}`}
                >
                  {renderIosEmojis(emoji)}
                </button>
              ))}
            </div>
          </div>
          <input
            type="text"
            value={safeData.draftMessageText ?? ''}
            onChange={(e) => onUpdateField('draftMessageText', e.target.value)}
            placeholder={isId ? 'Kirim pesan...' : 'Send a message...'}
            className={FORM_INPUT_CLS}
          />
          <span className="text-[10.5px] text-slate-500 dark:text-slate-400 block mt-1">
            {isId
              ? 'Ketik teks draft di kolom bawah "Kirim pesan..." (bisa diketik di sini atau langsung di preview bawah)'
              : 'Type draft text in the bottom "Send a message..." bar (type here or directly in the preview bottom bar)'}
          </span>
        </div>

        {/* Global Seen Status */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
          <label className={FORM_TOGGLE_CHIP_CLS}>
            <input
              type="checkbox"
              checked={safeData.showSeenStatus === true}
              onChange={(e) => {
                const checked = e.target.checked;
                const updatedMessages = activeMessages.map((m, idx) =>
                  idx === lastOutgoingIdx ? { ...m, showSeen: checked } : m
                );
                onUpdateActiveConv({ messages: updatedMessages }, { showSeenStatus: checked });
              }}
              className="rounded border-slate-300 text-purple-600 w-3.5 h-3.5 accent-purple-600 cursor-pointer"
            />
            <span>
              {isId ? 'Teks Status Dilihat (Seen Status)' : 'Seen Status Text (Seen 56m ago)'}
            </span>
          </label>
          {safeData.showSeenStatus === true && (
            <input
              type="text"
              value={
                safeData.seenText === 'Seen 56m ago' || safeData.seenText === 'Dilihat 56m lalu'
                  ? ''
                  : safeData.seenText ?? ''
              }
              onChange={(e) => {
                const val = e.target.value;
                const updatedMessages = activeMessages.map((m, idx) =>
                  idx === lastOutgoingIdx ? { ...m, showSeen: true, seenText: val } : m
                );
                onUpdateActiveConv(
                  { messages: updatedMessages },
                  { showSeenStatus: true, seenText: val }
                );
              }}
              placeholder={isId ? 'Dilihat 56m lalu' : 'Seen 56m ago'}
              className={FORM_INPUT_CLS}
            />
          )}
        </div>
      </FormSectionCard>
    </div>
  );
};

