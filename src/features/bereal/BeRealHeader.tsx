import React from 'react';
import { ChevronDown, Pause, Play, RotateCcw, X } from 'lucide-react';
import { BeRealData } from '../../types';
import { InlineEditableText } from '../../components/InlinePreviewControls';

interface BeRealHeaderProps {
  isDark: boolean;
  isId: boolean;
  isPip: boolean;
  showBackButton: boolean;
  showLogo: boolean;
  logoText: string;
  rawLogoText?: string;
  showTimer: boolean;
  formattedTimer: string;
  timerHours: number;
  timerMinutes: number;
  timerSeconds: number;
  timerRunning: boolean;
  configuredTotalSeconds: number;
  showSubmittedSheet: boolean;
  hasActivePosted: boolean;
  activePopover: null | 'timer' | 'add-friend' | 'audience' | 'music';
  canEditLogo: boolean;
  onBackClick: () => void;
  onToggleTimerPopover: () => void;
  onClosePopover: () => void;
  onEmitChange: (patch: Partial<BeRealData>) => void;
  onResetTimer: () => void;
}

export const BeRealHeader: React.FC<BeRealHeaderProps> = ({
  isDark,
  isId,
  isPip,
  showBackButton,
  showLogo,
  logoText,
  rawLogoText,
  showTimer,
  formattedTimer,
  timerHours,
  timerMinutes,
  timerSeconds,
  timerRunning,
  showSubmittedSheet,
  activePopover,
  canEditLogo,
  onBackClick,
  onToggleTimerPopover,
  onClosePopover,
  onEmitChange,
  onResetTimer,
}) => (
  <header className="px-5 pt-4 pb-3 shrink-0 grid grid-cols-[44px_1fr_44px] items-start relative z-20">
    {/* Left: Downward Chevron / Back */}
    <div className="flex items-center justify-start pt-0.5">
      {showBackButton && (
        <button
          type="button"
          onClick={onBackClick}
          className={`w-9 h-9 -ml-1.5 rounded-full flex items-center justify-center active:scale-95 transition-all cursor-pointer ${
            isDark ? 'text-white hover:bg-white/10' : 'text-[#111111] hover:bg-black/10'
          }`}
          aria-label="Back"
          title={
            showSubmittedSheet
              ? isId
                ? 'Kembali ke editor'
                : 'Back to editor'
              : isId
              ? 'Kembali / Menu'
              : 'Back / Minimize'
          }
        >
          <ChevronDown className={`w-[24px] h-[24px] stroke-[1.9] ${isDark ? 'text-white' : 'text-[#111111]'}`} />
        </button>
      )}
    </div>

    {/* Center: BeReal. Logo + Countdown Timer */}
    <div className="flex flex-col items-center justify-center text-center">
      {showLogo && (
        <h1 className={`text-[25px] font-black tracking-[-0.03em] leading-[1.05] ${isDark ? 'text-white' : 'text-[#111111]'}`}>
          <InlineEditableText
            value={rawLogoText || ''}
            emptyDisplay={logoText}
            placeholder="BeReal."
            onSave={canEditLogo ? (val) => onEmitChange({ logoText: val }) : undefined}
            inputClassName={`text-[22px] font-black text-center w-28 ${isDark ? 'text-white bg-white/10' : 'text-[#111111] bg-black/10'}`}
          />
        </h1>
      )}
      {showTimer && (
        <button
          type="button"
          onClick={onToggleTimerPopover}
          className={`mt-1.5 text-[15px] font-bold tabular-nums tracking-[0.02em] leading-none hover:opacity-80 transition-opacity cursor-pointer ${
            isDark ? 'text-white' : 'text-[#111111]'
          }`}
          title={isId ? 'Klik untuk ubah timer' : 'Click to edit timer'}
        >
          {formattedTimer}
        </button>
      )}
    </div>

    {/* Right spacer for exact optical centering */}
    <div className="flex items-center justify-end" />

    {/* Interactive Timer Quick Popover (Ignored in PNG Export) */}
    {activePopover === 'timer' && !isPip && (
      <div
        data-html2canvas-ignore="true"
        className="absolute left-1/2 -translate-x-1/2 top-[76px] z-40 w-[250px] rounded-2xl bg-[#18181A] border border-white/15 p-3 shadow-2xl space-y-2.5 text-left"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold text-white uppercase tracking-wider">
            {isId ? 'Atur Countdown' : 'Edit Countdown'}
          </span>
          <button
            type="button"
            onClick={onClosePopover}
            className="text-neutral-400 hover:text-white cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-1.5">
          {[
            { label: 'HH', val: timerHours, max: 99, key: 'timerHours' as const },
            { label: 'MM', val: timerMinutes, max: 59, key: 'timerMinutes' as const },
            { label: 'SS', val: timerSeconds, max: 59, key: 'timerSeconds' as const },
          ].map((unit) => (
            <div key={unit.key}>
              <span className="block text-[10px] text-neutral-400 text-center mb-0.5">
                {unit.label}
              </span>
              <input
                type="number"
                min={0}
                max={unit.max}
                value={unit.val}
                onChange={(e) => {
                  const num = Math.max(
                    0,
                    Math.min(unit.max, parseInt(e.target.value || '0', 10) || 0)
                  );
                  onEmitChange({ [unit.key]: num });
                }}
                className="w-full px-1.5 py-1 rounded-lg bg-black border border-white/15 text-center text-xs font-bold tabular-nums text-white focus:outline-none focus:border-white/40"
              />
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between gap-1.5 pt-1">
          <button
            type="button"
            onClick={() => onEmitChange({ timerRunning: !timerRunning })}
            className="flex-1 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[11px] font-semibold flex items-center justify-center gap-1 cursor-pointer"
          >
            {timerRunning ? (
              <>
                <Pause className="w-3 h-3" />
                <span>{isId ? 'Jeda' : 'Pause'}</span>
              </>
            ) : (
              <>
                <Play className="w-3 h-3" />
                <span>{isId ? 'Mulai' : 'Run'}</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={onResetTimer}
            className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[11px] font-semibold flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>
        </div>
      </div>
    )}
  </header>
);
