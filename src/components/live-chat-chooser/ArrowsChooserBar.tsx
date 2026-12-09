import React from 'react';
import { FilledLeftTriangle, FilledRightTriangle } from './YouMeTimeFloatingBar';

interface ArrowsChooserBarProps {
  containerRef: React.RefObject<HTMLDivElement | null>;
  isDark: boolean;
  isId: boolean;
  accentColor: string;
  onSendLeft: () => void;
  onSendRight: () => void;
}

export const ArrowsChooserBar: React.FC<ArrowsChooserBarProps> = ({
  containerRef,
  isDark,
  isId,
  accentColor,
  onSendLeft,
  onSendRight,
}) => (
  <div
    ref={containerRef}
    data-html2canvas-ignore="true"
    data-export-ignore="true"
    onClick={(e) => e.stopPropagation()}
    className={`absolute bottom-full right-0 mb-2 z-50 rounded-full p-1.5 shadow-2xl border backdrop-blur-xl print:hidden select-none ${
      isDark
        ? 'bg-slate-950/92 border-white/20 text-white'
        : 'bg-white/95 border-slate-200 text-slate-900'
    }`}
    style={{
      boxShadow: isDark
        ? '0 10px 28px rgba(0, 0, 0, 0.55)'
        : '0 10px 28px rgba(15, 23, 42, 0.18)',
    }}
  >
    <div className="flex items-center gap-2">
      <button
        type="button"
        aria-label={isId ? 'Kirim di sisi kiri' : 'Send on left side'}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onSendLeft();
        }}
        className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 cursor-pointer transition-all hover:scale-105 active:scale-95 border ${
          isDark
            ? 'bg-slate-800/95 hover:bg-slate-700 border-white/20 text-white'
            : 'bg-slate-100 hover:bg-slate-200 border-slate-300 text-slate-900'
        }`}
      >
        <FilledLeftTriangle />
      </button>

      <button
        type="button"
        aria-label={isId ? 'Kirim di sisi kanan' : 'Send on right side'}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onSendRight();
        }}
        className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 cursor-pointer transition-all hover:scale-105 hover:brightness-110 active:scale-95 text-white shadow-sm"
        style={{ backgroundColor: accentColor }}
      >
        <FilledRightTriangle />
      </button>
    </div>
  </div>
);
