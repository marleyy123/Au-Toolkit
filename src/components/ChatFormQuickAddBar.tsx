import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

export interface ChatQuickAddItem {
  id: string;
  label: string;
  bg: string;
  icon: React.ReactNode;
  requiresSide?: boolean;
}

interface ChatFormQuickAddBarProps {
  items: ChatQuickAddItem[];
  onAdd: (id: string, side: 'incoming' | 'outgoing') => void;
  leftLabel?: string;
  rightLabel?: string;
  isDark?: boolean;
}

export const QuickAddViewOnceIcon: React.FC = () => (
  <span className="w-4.5 h-4.5 rounded-full border-2 border-dashed border-white flex items-center justify-center text-[10px] font-bold leading-none">
    1
  </span>
);

export const QuickAddCallIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" className="w-4.5 h-4.5" fill="none">
    <path
      d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 0 0-1.01.24l-1.57 1.97c-2.83-1.44-5.15-3.75-6.59-6.59l1.97-1.57c.27-.27.35-.65.24-1.01A11.36 11.36 0 0 1 8.5 4.31c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1 0 9.39 7.61 17 17 17 .55 0 1-.45 1-1v-3.5c0-.55-.45-1-.99-1.01z"
      fill="#FFFFFF"
    />
    <path
      d="M11 12.5L17.5 6M13.5 6H17.5V10"
      stroke="#FFFFFF"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const QuickAddMissedCallIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" className="w-4.5 h-4.5" fill="none">
    <path
      d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 0 0-1.01.24l-1.57 1.97c-2.83-1.44-5.15-3.75-6.59-6.59l1.97-1.57c.27-.27.35-.65.24-1.01A11.36 11.36 0 0 1 8.5 4.31c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1 0 9.39 7.61 17 17 17 .55 0 1-.45 1-1v-3.5c0-.55-.45-1-.99-1.01z"
      fill="#FFFFFF"
    />
    <path
      d="M17.5 12.5L11 6M11 10V6H15"
      stroke="#FFFFFF"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const QuickAddVideoCallIcon: React.FC<{ bg?: string }> = ({ bg = '#64748b' }) => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
    <rect x="1.5" y="5.5" width="14" height="13" rx="2.5" fill="#FFFFFF" />
    <path
      d="M16 9.8L21.5 6.2C22.2 5.7 23 6.2 23 7.1V16.9C23 17.8 22.2 18.3 21.5 17.8L16 14.2V9.8Z"
      fill="#FFFFFF"
    />
    <path
      d="M4.5 15.5L12 8M8.2 8H12V11.8"
      stroke={bg}
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const QuickAddMissedVideoIcon: React.FC<{ bg?: string }> = ({ bg = '#e11d48' }) => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
    <rect x="1.5" y="5.5" width="14" height="13" rx="2.5" fill="#FFFFFF" />
    <path
      d="M16 9.8L21.5 6.2C22.2 5.7 23 6.2 23 7.1V16.9C23 17.8 22.2 18.3 21.5 17.8L16 14.2V9.8Z"
      fill="#FFFFFF"
    />
    <path
      d="M12 15.5L4.5 8M4.5 11.8V8H8.3"
      stroke={bg}
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const ChatFormQuickAddBar: React.FC<ChatFormQuickAddBarProps> = ({
  items,
  onAdd,
  leftLabel,
  rightLabel,
  isDark = false,
}) => {
  const { isId } = useLanguage();
  const resolvedLeftLabel = leftLabel ?? (isId ? 'Kamu' : 'You');
  const resolvedRightLabel = rightLabel ?? (isId ? 'Saya' : 'Me');
  const [selectedSide, setSelectedSide] = useState<'incoming' | 'outgoing'>('outgoing');

  return (
    <div className="space-y-3 pt-0.5">
      {/* Top You (Left) / Me (Right) Toggle */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div
          className={`inline-flex items-center p-1 rounded-full border ${
            isDark
              ? 'bg-slate-900 border-slate-700'
              : 'bg-slate-100 border-slate-200'
          }`}
        >
          <button
            type="button"
            onClick={() => setSelectedSide('incoming')}
            className={`px-3.5 py-1 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              selectedSide === 'incoming'
                ? 'bg-purple-600 text-white shadow-xs'
                : isDark
                  ? 'text-slate-300 hover:text-white'
                  : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <span>{resolvedLeftLabel}</span>
            <span className="text-[10px] opacity-80 font-medium">({isId ? 'Kiri' : 'Left'})</span>
          </button>

          <button
            type="button"
            onClick={() => setSelectedSide('outgoing')}
            className={`px-3.5 py-1 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              selectedSide === 'outgoing'
                ? 'bg-purple-600 text-white shadow-xs'
                : isDark
                  ? 'text-slate-300 hover:text-white'
                  : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <span>{resolvedRightLabel}</span>
            <span className="text-[10px] opacity-80 font-medium">({isId ? 'Kanan' : 'Right'})</span>
          </button>
        </div>
      </div>

      {/* Circular 1-Click Quick-Add Icons */}
      <div className="flex flex-wrap items-start gap-x-3 gap-y-2.5">
        {items.map((item) => (
          <div key={item.id} className="flex flex-col items-center w-[54px]">
            <button
              type="button"
              onClick={() => {
                onAdd(item.id, item.requiresSide === false ? 'incoming' : selectedSide);
              }}
              className="w-10 h-10 rounded-full flex items-center justify-center text-white shadow-sm transition-transform cursor-pointer active:scale-90 hover:scale-105"
              style={{ backgroundColor: item.bg }}
              title={`${item.label}${item.requiresSide === false ? '' : ` (${selectedSide === 'incoming' ? `${resolvedLeftLabel} • ${isId ? 'Kiri' : 'Left'}` : `${resolvedRightLabel} • ${isId ? 'Kanan' : 'Right'}`})`}`}
            >
              {item.icon}
            </button>
            <span
              className={`mt-1 text-[10.5px] font-medium leading-tight text-center truncate max-w-[58px] ${
                isDark ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

