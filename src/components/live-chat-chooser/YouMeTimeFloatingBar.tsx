import React, { useState } from 'react';
import { ChevronDown, X } from 'lucide-react';
import { formatChatTime } from '../../utils/chatTimeUtils';

export const clamp = (val: number, min: number, max: number) => Math.min(Math.max(val, min), Math.max(min, max));

export const FilledLeftTriangle: React.FC = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0 fill-current -translate-x-px" aria-hidden="true">
    <path d="M16 4.5L6.5 12L16 19.5V4.5Z" />
  </svg>
);

export const FilledRightTriangle: React.FC = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0 fill-current translate-x-px" aria-hidden="true">
    <path d="M8 4.5L17.5 12L8 19.5V4.5Z" />
  </svg>
);

interface YouMeTimeFloatingBarProps {
  containerRef: React.RefObject<HTMLDivElement | null>;
  resolvedPos: { x: number; y: number } | null;
  isDark: boolean;
  isId: boolean;
  isMinimized: boolean;
  setIsMinimized: (val: boolean) => void;
  isGroupChat: boolean;
  isMemberPickerOpen: boolean;
  setIsMemberPickerOpen: React.Dispatch<React.SetStateAction<boolean>>;
  cleanedGroupMembers: string[];
  activeSide: 'incoming' | 'outgoing' | null;
  activeSenderName: string | null;
  sendTime: string;
  onChangeSendTime?: (time: string) => void;
  onSelectSide?: (side: 'incoming' | 'outgoing') => void;
  onSendLeft: () => void;
  onSendRight: () => void;
  onSelectGroupMember?: (memberName: string) => void;
}

export const YouMeTimeFloatingBar: React.FC<YouMeTimeFloatingBarProps> = ({
  containerRef,
  resolvedPos,
  isDark,
  isId,
  isMinimized,
  setIsMinimized,
  isGroupChat,
  isMemberPickerOpen,
  setIsMemberPickerOpen,
  cleanedGroupMembers,
  activeSide,
  activeSenderName,
  sendTime,
  onChangeSendTime,
  onSelectSide,
  onSendLeft,
  onSendRight,
  onSelectGroupMember,
}) => {
  const [customMemberInput, setCustomMemberInput] = useState('');

  const isYouActive = activeSide === 'incoming';
  const isMeActive = activeSide === 'outgoing';
  const selectedMemberLabel = (activeSenderName || '').trim();
  const leftDisplayLabel = isGroupChat ? selectedMemberLabel || 'GC' : 'You';

  const handleSelectYouOrGc = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();

    if (isGroupChat) {
      if (!selectedMemberLabel && cleanedGroupMembers.length > 0 && onSelectGroupMember) {
        onSelectGroupMember(cleanedGroupMembers[0]);
      } else if (onSelectSide) {
        onSelectSide('incoming');
      }
      setIsMemberPickerOpen((prev) => !prev);
      return;
    }

    setIsMemberPickerOpen(false);
    if (onSelectSide) {
      onSelectSide('incoming');
    } else {
      onSendLeft();
    }
  };

  const handleSelectMe = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();

    setIsMemberPickerOpen(false);
    if (onSelectSide) {
      onSelectSide('outgoing');
    } else {
      onSendRight();
    }
  };

  const handlePickMember = (memberName: string) => {
    const clean = memberName.trim();
    if (!clean) return;
    if (onSelectGroupMember) {
      onSelectGroupMember(clean);
    } else if (onSelectSide) {
      onSelectSide('incoming');
    } else {
      onSendLeft();
    }
    setCustomMemberInput('');
    setIsMemberPickerOpen(false);
  };

  const minimizedLabel = isMeActive
    ? 'Me'
    : isYouActive
      ? leftDisplayLabel
      : isGroupChat
        ? 'GC · Me'
        : 'You · Me';

  const minimizedBadgeClasses = isMeActive
    ? 'bg-purple-600 text-white border-purple-500'
    : isYouActive
      ? 'bg-sky-500 text-white border-sky-400'
      : isDark
        ? 'bg-[#1c1c1e]/95 text-white border-white/16'
        : 'bg-white/95 text-slate-900 border-black/10';

  return (
    <div
      ref={containerRef}
      data-html2canvas-ignore="true"
      data-export-ignore="true"
      onPointerDown={(e) => e.stopPropagation()}
      onMouseDown={(e) => e.stopPropagation()}
      onClick={(e) => e.stopPropagation()}
      onDoubleClick={(e) => e.stopPropagation()}
      style={{
        position: 'fixed',
        left: resolvedPos ? `${resolvedPos.x}px` : '-9999px',
        top: resolvedPos ? `${resolvedPos.y}px` : '-9999px',
        visibility: resolvedPos ? 'visible' : 'hidden',
        zIndex: 9999,
        boxShadow: isDark
          ? '0 6px 20px rgba(0, 0, 0, 0.45)'
          : '0 6px 20px rgba(15, 23, 42, 0.12)',
      }}
      className={`no-drag border backdrop-blur-xl print:hidden select-none rounded-full ${
        isMinimized
          ? `p-0 ${minimizedBadgeClasses}`
          : `px-1.5 py-1 ${
              isDark
                ? 'bg-[#1c1c1e]/92 border-white/14 text-white'
                : 'bg-white/94 border-black/8 text-slate-900'
            }`
      }`}
    >
      {isMinimized ? (
        <button
          type="button"
          aria-label={isId ? 'Buka kontrol kirim' : 'Open send controls'}
          title={`${minimizedLabel} • ${formatChatTime(sendTime, '12.00')}`}
          onMouseDown={(e) => e.preventDefault()}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setIsMinimized(false);
          }}
          className="h-6 min-w-[34px] max-w-[96px] px-2.5 rounded-full flex items-center justify-center text-[10px] font-bold tracking-tight cursor-pointer"
        >
          <span className="truncate">{minimizedLabel}</span>
        </button>
      ) : (
        <div className="relative flex items-center gap-1">
          {/* Compact GC Member Picker Popover */}
          {isGroupChat && isMemberPickerOpen && (
            <div
              onPointerDown={(e) => e.stopPropagation()}
              onMouseDown={(e) => e.stopPropagation()}
              onClick={(e) => e.stopPropagation()}
              style={{
                boxShadow: isDark
                  ? '0 10px 28px rgba(0, 0, 0, 0.55)'
                  : '0 10px 24px rgba(15, 23, 42, 0.14)',
              }}
              className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 w-[205px] max-w-[82vw] rounded-2xl border p-2 backdrop-blur-xl ${
                isDark
                  ? 'bg-[#1c1c1e]/96 border-white/16 text-white'
                  : 'bg-white/97 border-black/10 text-slate-900'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5 px-0.5">
                <span className={`text-[10px] font-semibold ${isDark ? 'text-white/60' : 'text-slate-500'}`}>
                  {isId ? 'Pilih nama pengirim' : 'Choose sender name'}
                </span>
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setIsMemberPickerOpen(false);
                  }}
                  className={`w-4 h-4 rounded-full flex items-center justify-center cursor-pointer ${
                    isDark ? 'text-white/60 hover:bg-white/12 hover:text-white' : 'text-slate-400 hover:bg-black/8 hover:text-slate-700'
                  }`}
                >
                  <X className="w-2.5 h-2.5" strokeWidth={2.5} />
                </button>
              </div>

              {cleanedGroupMembers.length > 0 && (
                <div className="flex flex-wrap items-center gap-1 max-h-[100px] overflow-y-auto mb-1.5">
                  {cleanedGroupMembers.map((memberName) => {
                    const isPicked =
                      isYouActive &&
                      selectedMemberLabel.toLowerCase() === memberName.toLowerCase();
                    return (
                      <button
                        key={memberName}
                        type="button"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          handlePickMember(memberName);
                        }}
                        className={`h-6 px-2.5 rounded-full text-[10.5px] font-semibold cursor-pointer transition-colors border max-w-[140px] truncate ${
                          isPicked
                            ? 'bg-sky-500 text-white border-sky-500 shadow-2xs'
                            : isDark
                              ? 'bg-white/8 hover:bg-white/15 border-white/12 text-white/90'
                              : 'bg-black/[0.045] hover:bg-black/[0.09] border-black/10 text-slate-800'
                        }`}
                      >
                        {memberName}
                      </button>
                    );
                  })}
                </div>
              )}

              <div className="flex items-center gap-1">
                <input
                  type="text"
                  value={customMemberInput}
                  onChange={(e) => setCustomMemberInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && customMemberInput.trim()) {
                      e.preventDefault();
                      e.stopPropagation();
                      handlePickMember(customMemberInput);
                    }
                  }}
                  placeholder={isId ? 'Ketik nama...' : 'Type name...'}
                  className={`flex-1 min-w-0 h-6 px-2 rounded-full text-[10.5px] border outline-none ${
                    isDark
                      ? 'bg-white/8 border-white/14 text-white placeholder:text-white/40 focus:border-sky-400'
                      : 'bg-black/[0.04] border-black/10 text-slate-900 placeholder:text-slate-400 focus:border-sky-500'
                  }`}
                />
                {customMemberInput.trim() && (
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      handlePickMember(customMemberInput);
                    }}
                    className="h-6 px-2 rounded-full bg-sky-500 text-white text-[10px] font-semibold cursor-pointer shrink-0 hover:bg-sky-600"
                  >
                    OK
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Minimal Segmented You/Name & Me Toggle */}
          <div
            className={`flex items-center rounded-full p-0.5 gap-0.5 ${
              isDark ? 'bg-white/8' : 'bg-black/[0.05]'
            }`}
          >
            <button
              type="button"
              title={
                isGroupChat
                  ? isId
                    ? 'Pilih nama pengirim kiri (GC)'
                    : 'Choose left sender name (GC)'
                  : isId
                    ? 'Kirim sebagai You (Kiri)'
                    : 'Send as You (Left)'
              }
              onMouseDown={(e) => e.preventDefault()}
              onClick={handleSelectYouOrGc}
              className={`h-5.5 px-2.5 rounded-full text-[10.5px] font-semibold flex items-center justify-center gap-0.5 shrink-0 cursor-pointer transition-colors ${
                isYouActive
                  ? 'bg-sky-500 text-white shadow-2xs'
                  : isDark
                    ? 'text-white/75 hover:text-white'
                    : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <span className="max-w-[74px] truncate">{leftDisplayLabel}</span>
              {isGroupChat && (
                <ChevronDown
                  className={`w-2.5 h-2.5 shrink-0 opacity-85 transition-transform ${
                    isMemberPickerOpen ? 'rotate-180' : ''
                  }`}
                  strokeWidth={2.5}
                />
              )}
            </button>

            <button
              type="button"
              title={isId ? 'Kirim sebagai Me (Kanan)' : 'Send as Me (Right)'}
              onMouseDown={(e) => e.preventDefault()}
              onClick={handleSelectMe}
              className={`h-5.5 px-2.5 rounded-full text-[10.5px] font-semibold flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
                isMeActive
                  ? 'bg-purple-600 text-white shadow-2xs'
                  : isDark
                    ? 'text-white/75 hover:text-white'
                    : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <span>Me</span>
            </button>
          </div>

          <span
            className={`w-px h-3.5 shrink-0 ${isDark ? 'bg-white/14' : 'bg-black/10'}`}
            aria-hidden="true"
          />

          {/* Compact Inline Time Input */}
          <input
            type="text"
            inputMode="decimal"
            aria-label={isId ? 'Waktu kirim' : 'Send time'}
            title={isId ? 'Jam pesan' : 'Message time'}
            value={sendTime}
            onChange={(e) => onChangeSendTime?.(e.target.value)}
            onBlur={(e) => onChangeSendTime?.(formatChatTime(e.target.value, '12.00'))}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                e.stopPropagation();
                onChangeSendTime?.(formatChatTime(sendTime, '12.00'));
                e.currentTarget.blur();
              }
            }}
            placeholder="12.00"
            className={`w-[34px] h-5 bg-transparent border-none outline-none text-[10.5px] font-medium tabular-nums text-center p-0 leading-none ${
              isDark
                ? 'text-white/80 placeholder:text-white/35 focus:text-white'
                : 'text-slate-700 placeholder:text-slate-400 focus:text-slate-950'
            }`}
          />

          {/* Minimal Minimize Button */}
          <button
            type="button"
            aria-label={isId ? 'Kecilkan' : 'Minimize'}
            title={isId ? 'Kecilkan' : 'Minimize'}
            onMouseDown={(e) => e.preventDefault()}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setIsMemberPickerOpen(false);
              onChangeSendTime?.(formatChatTime(sendTime, '12.00'));
              setIsMinimized(true);
            }}
            className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
              isDark
                ? 'text-white/50 hover:bg-white/12 hover:text-white'
                : 'text-slate-400 hover:bg-black/[0.07] hover:text-slate-800'
            }`}
          >
            <X className="w-2.5 h-2.5" strokeWidth={2.5} />
          </button>
        </div>
      )}
    </div>
  );
};
