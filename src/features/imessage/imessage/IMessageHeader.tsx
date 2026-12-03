import React from 'react';
import { ChevronLeft, ChevronRight, Video } from 'lucide-react';
import { IMessageChatData } from '../../../types';
import { renderFormattedTextWithAppleEmojis } from '../../../utils/emojiUtils';
import { InlineEditableText, stopCanvasDrag, triggerImageFilePicker } from '../../../components/InlinePreviewControls';

interface IMessageHeaderProps {
  data: IMessageChatData;
  isLiquidGlass: boolean;
  isDark: boolean;
  isId: boolean;
  currentAccent: string;
  displayUsername: string;
  onChange?: (updated: IMessageChatData) => void;
}

export const IMessageHeader: React.FC<IMessageHeaderProps> = ({
  data,
  isLiquidGlass,
  isDark,
  isId,
  currentAccent,
  displayUsername,
  onChange,
}) => {
  const {
    chatType = 'direct',
    groupAvatars = [],
    contactName = '',
    contactAvatar = '',
    backBadgeCount = '',
    showBackBadge = true,
  } = data;

  return (
    <div
      className={`w-full shrink-0 relative z-30 ${
        isLiquidGlass ? 'px-3 pt-4 pb-2.5' : 'px-3 pt-2.5 pb-1.5 border-b'
      }`}
      style={{
        borderColor: !isLiquidGlass
          ? isDark
            ? 'rgba(255, 255, 255, 0.10)'
            : 'rgba(0, 0, 0, 0.08)'
          : undefined,
        background: isLiquidGlass
          ? isDark
            ? 'linear-gradient(to bottom, rgba(12, 12, 14, 0.72) 0%, rgba(12, 12, 14, 0.34) 68%, transparent 100%)'
            : 'linear-gradient(to bottom, rgba(255, 255, 255, 0.86) 0%, rgba(255, 255, 255, 0.45) 68%, transparent 100%)'
          : isDark
          ? '#000000'
          : '#FFFFFF',
      }}
    >
      <div className={`flex items-center justify-between relative ${isLiquidGlass ? 'min-h-[78px] items-start' : 'min-h-[54px]'}`}>
        {/* Upper Left: Back Capsule / Chevron + Count */}
        <div className={`flex items-center z-10 ${isLiquidGlass ? 'pt-0.5' : ''}`}>
          {isLiquidGlass ? (
            <div
              className="inline-flex items-center gap-1.5 h-[44px] min-w-[44px] justify-center rounded-full px-3 transition-all"
              style={{
                backgroundColor: isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(255, 255, 255, 0.78)',
                border: isDark ? '1px solid rgba(255, 255, 255, 0.24)' : '1px solid rgba(0, 0, 0, 0.10)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                boxShadow: isDark
                  ? '0 4px 16px rgba(0,0,0,0.22), inset 0 1px 0 rgba(255,255,255,0.10)'
                  : '0 2px 10px rgba(0,0,0,0.06)',
              }}
            >
              <ChevronLeft
                className="w-[24px] h-[24px] -ml-0.5 shrink-0"
                style={{ color: isDark ? '#FFFFFF' : '#1C1C1E', strokeWidth: 2.4 }}
              />
              {showBackBadge !== false && Boolean(backBadgeCount && backBadgeCount.trim() !== '') && (
                <span
                  className="min-w-[28px] h-[21px] px-2 rounded-full flex items-center justify-center text-[13px] font-semibold leading-none tabular-nums"
                  style={{
                    backgroundColor: isDark ? '#FFFFFF' : currentAccent,
                    color: isDark ? '#111112' : '#FFFFFF',
                  }}
                >
                  {backBadgeCount}
                </span>
              )}
            </div>
          ) : (
            <div className="flex items-center -ml-1 py-1" style={{ color: currentAccent }}>
              <ChevronLeft className="w-7 h-7" strokeWidth={2.5} />
              {showBackBadge !== false && Boolean(backBadgeCount && backBadgeCount.trim() !== '') && (
                <span className="text-[15.5px] font-medium -ml-1 tabular-nums">{backBadgeCount}</span>
              )}
            </div>
          )}
        </div>

        {/* Dead-Center Horizontal Alignment: Contact Avatar + Name Pill / Label */}
        <div className="absolute left-1/2 -translate-x-1/2 top-[3px] flex flex-col items-center justify-center pointer-events-none">
          {chatType === 'group' ? (
            <div className="relative z-20 flex items-center justify-center pointer-events-auto">
              <div className="flex items-center justify-center -space-x-3">
                {(groupAvatars && groupAvatars.length > 0 ? groupAvatars : ['', '', '']).map((av, idx, arr) => {
                  const avSize = arr.length > 4 ? 30 : 36;
                  const prevCx = 12 - avSize / 2;
                  const prevCy = avSize / 2;
                  const cutR = avSize / 2 + 2.5;
                  const overlapMask =
                    idx > 0
                      ? `radial-gradient(circle at ${prevCx}px ${prevCy}px, transparent ${cutR - 0.5}px, black ${cutR + 0.5}px)`
                      : undefined;
                  return (
                    <div
                      key={idx}
                      onPointerDown={onChange ? stopCanvasDrag : undefined}
                      onMouseDown={onChange ? stopCanvasDrag : undefined}
                      onClick={(e) => {
                        if (!onChange) return;
                        e.stopPropagation();
                        triggerImageFilePicker((url) => {
                          const base = groupAvatars && groupAvatars.length > 0 ? [...groupAvatars] : ['', '', ''];
                          base[idx] = url;
                          onChange({ ...data, groupAvatars: base });
                        });
                      }}
                      title={onChange ? (isId ? `Klik untuk ganti foto peserta ${idx + 1}` : `Click to change participant ${idx + 1} photo`) : undefined}
                      className={`relative rounded-full overflow-hidden shrink-0 flex items-center justify-center ${
                        isDark ? 'bg-[#2C2C2E]' : 'bg-[#D1D1D6]'
                      } ${onChange ? 'no-drag cursor-pointer hover:opacity-85 transition-opacity' : ''}`}
                      style={{
                        width: `${avSize}px`,
                        height: `${avSize}px`,
                        zIndex: arr.length - idx,
                        ...(overlapMask ? { maskImage: overlapMask, WebkitMaskImage: overlapMask } : {}),
                      }}
                    >
                      {av && av.trim() !== '' ? (
                        <img
                          src={av}
                          alt={`Participant ${idx + 1}`}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <svg className="w-4 h-4 text-white fill-current" viewBox="0 0 24 24">
                          <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                        </svg>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div
              onPointerDown={onChange ? stopCanvasDrag : undefined}
              onMouseDown={onChange ? stopCanvasDrag : undefined}
              onClick={(e) => {
                if (!onChange) return;
                e.stopPropagation();
                triggerImageFilePicker((url) => onChange({ ...data, contactAvatar: url }));
              }}
              title={onChange ? (isId ? 'Klik untuk ganti foto profil' : 'Click to change profile photo') : undefined}
              className={`pointer-events-auto relative z-20 ${
                isLiquidGlass ? 'w-[46px] h-[46px]' : 'w-[38px] h-[38px]'
              } rounded-full overflow-hidden flex items-center justify-center shrink-0 ${
                isDark ? 'bg-[#2C2C2E]' : 'bg-[#D1D1D6]'
              } ${onChange ? 'no-drag cursor-pointer hover:opacity-85 transition-opacity' : ''}`}
              style={{
                boxShadow: isDark
                  ? '0 3px 12px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.12)'
                  : '0 2px 8px rgba(0,0,0,0.12), 0 0 0 1px rgba(255,255,255,0.85)',
              }}
            >
              {contactAvatar && contactAvatar.trim() !== '' ? (
                <img
                  src={contactAvatar}
                  alt={displayUsername}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <svg className={`${isLiquidGlass ? 'w-7 h-7' : 'w-6 h-6'} text-white fill-current`} viewBox="0 0 24 24">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                </svg>
              )}
            </div>
          )}

          {/* Contact Name Pill / Classic Text */}
          {isLiquidGlass ? (
            <div
              className={`pointer-events-auto ${
                chatType === 'group' ? '-mt-[7px]' : '-mt-[8px]'
              } relative z-10 inline-flex items-center justify-center gap-0.5 rounded-full px-2.5 pt-[9px] pb-[3px] max-w-[170px]`}
              style={{
                backgroundColor: isDark ? 'rgba(38, 38, 42, 0.82)' : 'rgba(255, 255, 255, 0.88)',
                border: isDark ? '1px solid rgba(255, 255, 255, 0.24)' : '1px solid rgba(0, 0, 0, 0.10)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                boxShadow: isDark
                  ? '0 4px 14px rgba(0,0,0,0.38), inset 0 1px 0 rgba(255,255,255,0.12)'
                  : '0 2px 10px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.85)',
              }}
            >
              <span
                className="text-[12px] font-semibold tracking-[-0.15px] leading-tight truncate"
                style={{ color: isDark ? '#FFFFFF' : '#1C1C1E' }}
              >
                <InlineEditableText
                  value={contactName}
                  emptyDisplay={isId ? 'Nama' : 'Name'}
                  placeholder={isId ? 'Nama' : 'Name'}
                  onSave={onChange ? (val) => onChange({ ...data, contactName: val }) : undefined}
                  renderDisplay={(txt) => renderFormattedTextWithAppleEmojis(txt)}
                  className="inline-block truncate max-w-full"
                  inputClassName="text-[12px] font-semibold text-center max-w-[140px]"
                />
              </span>
              <ChevronRight
                className="w-[11px] h-[11px] shrink-0 opacity-85"
                style={{ color: isDark ? '#FFFFFF' : '#6E6E73', strokeWidth: 2.4 }}
              />
            </div>
          ) : (
            <div className="pointer-events-auto flex items-center space-x-0.5 mt-0.5 max-w-[180px]">
              <span
                className={`text-[11.5px] font-medium tracking-tight truncate ${
                  isDark ? 'text-white' : 'text-black'
                }`}
              >
                <InlineEditableText
                  value={contactName}
                  emptyDisplay={isId ? 'Nama' : 'Name'}
                  placeholder={isId ? 'Nama' : 'Name'}
                  onSave={onChange ? (val) => onChange({ ...data, contactName: val }) : undefined}
                  renderDisplay={(txt) => renderFormattedTextWithAppleEmojis(txt)}
                  className="inline-block truncate max-w-full"
                  inputClassName="text-[11.5px] font-medium text-center max-w-[150px]"
                />
              </span>
              <ChevronRight className="w-2.5 h-2.5 shrink-0" style={{ color: currentAccent }} strokeWidth={2.8} />
            </div>
          )}
        </div>

        {/* Upper Right: Outlined Translucent Video Call Button */}
        <div className={`flex items-center justify-end z-10 min-w-[44px] ${isLiquidGlass ? 'pt-0.5' : ''}`}>
          {isLiquidGlass ? (
            <div
              className="w-[44px] h-[44px] rounded-full flex items-center justify-center shrink-0"
              style={{
                backgroundColor: isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(255, 255, 255, 0.78)',
                border: isDark ? '1px solid rgba(255, 255, 255, 0.24)' : '1px solid rgba(0, 0, 0, 0.10)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                boxShadow: isDark
                  ? '0 4px 16px rgba(0,0,0,0.22), inset 0 1px 0 rgba(255,255,255,0.10)'
                  : '0 2px 10px rgba(0,0,0,0.06)',
              }}
            >
              <Video
                className="w-[23px] h-[23px]"
                style={{ color: isDark ? '#FFFFFF' : '#1C1C1E', strokeWidth: 1.85 }}
              />
            </div>
          ) : (
            <Video className="w-[25px] h-[25px]" style={{ color: currentAccent, strokeWidth: 2.1 }} />
          )}
        </div>
      </div>
    </div>
  );
};
