import React from 'react';
import { TikTokDMConversation, TikTokDMData } from '../../../types';
import { ChevronLeft, MoreHorizontal, Phone, User, X } from 'lucide-react';
import { InlineEditableText, triggerImageFilePicker, stopCanvasDrag } from '../../../components/InlinePreviewControls';
import { TikTokVerifiedBadge } from '../../../components/Icons';
import { ResolvedTikTokDMTheme } from './TikTokDMIcons';

interface TikTokDMHeaderProps {
  safeData: TikTokDMData;
  theme: ResolvedTikTokDMTheme;
  isId: boolean;
  isPip: boolean;
  canEdit: boolean;
  scaleFont: (px: number) => string;
  chatPartnerName: string;
  chatPartnerUsername: string;
  chatPartnerAvatar: string;
  chatPartnerStatus: string;
  isOnline: boolean;
  activeVerified: TikTokDMData['verified'];
  isGroupChat: boolean;
  groupAv1: string;
  groupMembers: string;
  showPartnerStatus: boolean;
  showVoiceCallButton: boolean;
  isHeaderPopoverOpen: boolean;
  onToggleHeaderPopover: () => void;
  onCloseHeaderPopover: () => void;
  onPatchConversation: (convPatch: Partial<TikTokDMConversation>) => void;
  onEmitData: (next: TikTokDMData) => void;
}

export const TikTokDMHeader: React.FC<TikTokDMHeaderProps> = ({
  safeData,
  theme,
  isId,
  isPip,
  canEdit,
  scaleFont,
  chatPartnerName,
  chatPartnerUsername,
  chatPartnerAvatar,
  chatPartnerStatus,
  isOnline,
  activeVerified,
  isGroupChat,
  groupAv1,
  groupMembers,
  showPartnerStatus,
  showVoiceCallButton,
  isHeaderPopoverOpen,
  onToggleHeaderPopover,
  onCloseHeaderPopover,
  onPatchConversation,
  onEmitData,
}) => {
  const {
    isDark,
    customHdrBg,
    customHdrText,
    customIcnColor,
    customSecTextColor,
    mutedText,
    pillSurface,
  } = theme;

  return (
    <div
      style={{
        background: customHdrBg,
        color: customHdrText,
      }}
      className={`relative z-20 px-3.5 py-2.5 flex items-center justify-between gap-2 shrink-0 border-b ${
        customHdrBg
          ? isDark
            ? 'border-white/10'
            : 'border-black/10'
          : isDark
          ? 'bg-[#0E0E10] border-[#232327]'
          : 'bg-white border-[#EBECEF]'
      }`}
    >
      <div className="flex items-center gap-2.5 min-w-0 flex-1">
        <button
          type="button"
          style={{ color: customIcnColor }}
          className={`p-1 -ml-1 rounded-full hover:opacity-75 transition-opacity cursor-pointer shrink-0 ${
            !customIcnColor ? (isDark ? 'text-white' : 'text-[#161823]') : ''
          }`}
          title={isId ? 'Kembali' : 'Back'}
        >
          <ChevronLeft className="w-6 h-6 stroke-[2.3]" />
        </button>

        {/* Partner or Single Group Avatar */}
        {isGroupChat ? (
          <div
            onPointerDown={canEdit ? stopCanvasDrag : undefined}
            onMouseDown={canEdit ? stopCanvasDrag : undefined}
            onClick={(e) => {
              if (!canEdit) return;
              e.stopPropagation();
              triggerImageFilePicker((url) =>
                onPatchConversation({
                  partnerAvatar: url,
                  groupAvatars: [url],
                })
              );
            }}
            title={
              canEdit
                ? isId
                  ? 'Klik untuk ganti foto profil grup'
                  : 'Click to change group photo'
                : undefined
            }
            className={`relative shrink-0 ${
              canEdit ? 'no-drag cursor-pointer hover:opacity-85 transition-opacity' : ''
            }`}
          >
            <div
              className={`w-9 h-9 rounded-full overflow-hidden flex items-center justify-center border ${
                isDark
                  ? 'bg-neutral-900 border-neutral-800 text-neutral-500'
                  : 'bg-neutral-100 border-neutral-200 text-neutral-400'
              }`}
            >
              {groupAv1 ? (
                <img
                  src={groupAv1}
                  alt={chatPartnerName || 'Group'}
                  className="w-full h-full object-cover"
                />
              ) : (
                <User className="w-5 h-5 opacity-45" />
              )}
            </div>
          </div>
        ) : (
          <div
            onPointerDown={canEdit ? stopCanvasDrag : undefined}
            onMouseDown={canEdit ? stopCanvasDrag : undefined}
            onClick={(e) => {
              if (!canEdit) return;
              e.stopPropagation();
              triggerImageFilePicker((url) => onPatchConversation({ partnerAvatar: url }));
            }}
            title={
              canEdit
                ? isId
                  ? 'Klik untuk ganti foto profil'
                  : 'Click to change profile photo'
                : undefined
            }
            className={`relative shrink-0 ${
              canEdit ? 'no-drag cursor-pointer hover:opacity-85 transition-opacity' : ''
            }`}
          >
            <div
              className={`w-9 h-9 rounded-full overflow-hidden flex items-center justify-center border ${
                isDark
                  ? 'bg-neutral-900 border-neutral-800 text-neutral-500'
                  : 'bg-neutral-100 border-neutral-200 text-neutral-400'
              }`}
            >
              {chatPartnerAvatar ? (
                <img
                  src={chatPartnerAvatar}
                  alt={chatPartnerName || 'username'}
                  className="w-full h-full object-cover"
                />
              ) : (
                <User className="w-5 h-5 opacity-45" />
              )}
            </div>
            {isOnline && (
              <span
                className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-[#22C55E] border-[1.8px] ${
                  isDark ? 'border-[#0E0E10]' : 'border-white'
                }`}
              />
            )}
          </div>
        )}

        {/* Partner/Group Name, Verified Badge & Subtitle */}
        <div className="flex flex-col min-w-0">
          <div className="flex items-center gap-1 min-w-0">
            <span
              style={{ fontSize: scaleFont(15.5) }}
              className="font-bold tracking-tight leading-tight truncate"
            >
              <InlineEditableText
                value={chatPartnerName}
                emptyDisplay={
                  isGroupChat
                    ? isId
                      ? 'Nama Grup'
                      : 'Group Name'
                    : isId
                    ? 'Nama Akun'
                    : 'Account Name'
                }
                placeholder={
                  isGroupChat
                    ? isId
                      ? 'Nama Grup'
                      : 'Group Name'
                    : isId
                    ? 'Nama Akun'
                    : 'Account Name'
                }
                onSave={canEdit ? (val) => onPatchConversation({ partnerName: val }) : undefined}
                className="inline-block truncate max-w-full"
                inputClassName="text-[15px] font-bold max-w-[165px]"
              />
            </span>
            {activeVerified && activeVerified !== 'none' && (
              <TikTokVerifiedBadge className="w-3.5 h-3.5 shrink-0" />
            )}
          </div>

          {isGroupChat ? (
            (groupMembers || canEdit) && (
              <span
                style={{ color: customSecTextColor, fontSize: scaleFont(11) }}
                className={`leading-tight truncate mt-0.5 ${!customSecTextColor ? mutedText : ''}`}
              >
                <InlineEditableText
                  value={groupMembers}
                  emptyDisplay={canEdit ? (isId ? 'Anggota grup...' : 'Group members...') : ''}
                  placeholder={isId ? 'Anggota 1, Anggota 2' : 'Member 1, Member 2'}
                  onSave={canEdit ? (val) => onPatchConversation({ groupMembers: val }) : undefined}
                  className="inline-block truncate max-w-full"
                  inputClassName="text-[11px] max-w-[160px]"
                />
              </span>
            )
          ) : (
            (chatPartnerUsername || (showPartnerStatus && (chatPartnerStatus || isOnline)) || canEdit) && (
              <span
                style={{ color: customSecTextColor, fontSize: scaleFont(11) }}
                className={`leading-tight truncate mt-0.5 flex items-center gap-1 ${
                  !customSecTextColor ? mutedText : ''
                }`}
              >
                {(chatPartnerUsername || canEdit) && (
                  <InlineEditableText
                    value={chatPartnerUsername.replace(/^@+/, '')}
                    emptyDisplay={canEdit ? '@username' : ''}
                    placeholder="username"
                    prefix="@"
                    stripPrefixOnEdit
                    onSave={
                      canEdit
                        ? (val) =>
                            onPatchConversation({
                              partnerUsername: val.replace(/^@+/, ''),
                            })
                        : undefined
                    }
                    className="inline-block truncate max-w-[110px]"
                    inputClassName="text-[11px] max-w-[100px]"
                  />
                )}
                {(chatPartnerUsername || canEdit) &&
                showPartnerStatus &&
                (chatPartnerStatus || isOnline) ? (
                  <span>·</span>
                ) : null}
                {showPartnerStatus && (
                  <InlineEditableText
                    value={chatPartnerStatus || ''}
                    emptyDisplay={isOnline ? (isId ? 'Aktif sekarang' : 'Active now') : 'Offline'}
                    placeholder={isId ? 'Aktif sekarang' : 'Active now'}
                    onSave={canEdit ? (val) => onPatchConversation({ partnerStatus: val }) : undefined}
                    className="inline-block truncate max-w-[110px]"
                    inputClassName="text-[11px] max-w-[100px]"
                  />
                )}
              </span>
            )
          )}
        </div>
      </div>

      {/* Chat Options (Phone Call Icon + 3 Dots Menu) */}
      <div
        style={{ color: customIcnColor }}
        className={`flex items-center gap-3 shrink-0 pr-0.5 ${
          !customIcnColor ? (isDark ? 'text-neutral-200' : 'text-[#161823]') : ''
        }`}
      >
        {showVoiceCallButton !== false && (
          <button
            type="button"
            onPointerDown={canEdit ? stopCanvasDrag : undefined}
            onMouseDown={canEdit ? stopCanvasDrag : undefined}
            onClick={(e) => {
              e.stopPropagation();
              if (!isPip && canEdit) {
                onEmitData({ ...safeData, phoneCallActive: !safeData.phoneCallActive });
              }
            }}
            className="no-drag hover:opacity-75 transition-opacity cursor-pointer"
            title={isId ? 'Panggilan Suara' : 'Voice Call'}
          >
            <Phone className="w-[21px] h-[21px] stroke-[2.1]" />
          </button>
        )}
        <button
          type="button"
          onClick={() => !isPip && onToggleHeaderPopover()}
          className="hover:opacity-75 transition-opacity cursor-pointer"
          title={isId ? 'Opsi Obrolan' : 'Chat Options'}
        >
          <MoreHorizontal className="w-6 h-6 stroke-[2.1]" />
        </button>
      </div>

      {/* Inline Header Edit Popover (Ignored in PNG export) */}
      {isHeaderPopoverOpen && !isPip && (
        <div
          data-html2canvas-ignore="true"
          className={`absolute right-3 top-14 z-40 w-[245px] rounded-2xl border p-3 shadow-2xl space-y-2.5 ${
            isDark
              ? 'bg-[#18181B] border-neutral-800 text-white'
              : 'bg-white border-slate-200 text-slate-900'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider">
              {isId ? 'Edit Cepat Lawan Bicara' : 'Quick Partner Edit'}
            </span>
            <button
              type="button"
              onClick={onCloseHeaderPopover}
              className="text-neutral-400 hover:text-neutral-200 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <input
            type="text"
            value={chatPartnerName}
            onChange={(e) => onPatchConversation({ partnerName: e.target.value })}
            placeholder={isId ? 'Nama Akun' : 'Account Name'}
            className={`w-full px-2.5 py-1.5 rounded-lg border text-xs outline-none ${pillSurface}`}
          />
          <input
            type="text"
            value={chatPartnerUsername}
            onChange={(e) => onPatchConversation({ partnerUsername: e.target.value })}
            placeholder="@username"
            className={`w-full px-2.5 py-1.5 rounded-lg border text-xs outline-none ${pillSurface}`}
          />
          <input
            type="text"
            value={chatPartnerStatus}
            onChange={(e) => onPatchConversation({ partnerStatus: e.target.value })}
            placeholder={isId ? 'Aktif sekarang' : 'Active now'}
            className={`w-full px-2.5 py-1.5 rounded-lg border text-xs outline-none ${pillSurface}`}
          />
          <div className="flex items-center justify-between text-xs pt-0.5">
            <label className="flex items-center gap-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={isOnline}
                onChange={(e) => onPatchConversation({ isOnline: e.target.checked })}
                className="rounded text-purple-600"
              />
              <span>Online</span>
            </label>
            <button
              type="button"
              onClick={() =>
                onEmitData({
                  ...safeData,
                  themeMode: isDark ? 'light' : 'dark',
                  themePreset: isDark ? 'tiktok_blue' : 'dark',
                })
              }
              className="px-2 py-1 rounded-lg bg-purple-600 text-white text-[11px] font-bold cursor-pointer"
            >
              {isDark
                ? isId
                  ? 'Mode Terang'
                  : 'Switch Light'
                : isId
                ? 'Mode Gelap'
                : 'Switch Dark'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
