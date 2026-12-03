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
      d="M17.8 14.5l-2.1-.25a1.6 1.6 0 0 0-1.32.46l-1.48 1.48a12.1 12.1 0 0 1-5.3-5.3l1.48-1.48c.35-.35.52-.83.46-1.32l-.25-2.1A1.6 1.6 0 0 0 7.7 4.4H5.5A1.6 1.6 0 0 0 3.9 6.1 15.2 15.2 0 0 0 17.9 20.1a1.6 1.6 0 0 0 1.7-1.6v-2.2a1.6 1.6 0 0 0-1.8-1.8z"
      transform="matrix(1.12 0 0 1.12 -1.2 -1.2)"
      fill="#FFFFFF"
    />
    <path
      d="M13.5 9.5L19 4M19 4H15M19 4V8"
      stroke="#FFFFFF"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const QuickAddMissedCallIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" className="w-4.5 h-4.5" fill="none">
    <path
      d="M17.8 14.5l-2.1-.25a1.6 1.6 0 0 0-1.32.46l-1.48 1.48a12.1 12.1 0 0 1-5.3-5.3l1.48-1.48c.35-.35.52-.83.46-1.32l-.25-2.1A1.6 1.6 0 0 0 7.7 4.4H5.5A1.6 1.6 0 0 0 3.9 6.1 15.2 15.2 0 0 0 17.9 20.1a1.6 1.6 0 0 0 1.7-1.6v-2.2a1.6 1.6 0 0 0-1.8-1.8z"
      transform="matrix(1.12 0 0 1.12 -1.2 -1.2)"
      fill="#FFFFFF"
    />
    <path
      d="M19 4L13.5 9.5M13.5 9.5H17.5M13.5 9.5V5.5"
      stroke="#FFFFFF"
      strokeWidth="2"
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
      d="M6 14L11 9M11 9H7.2M11 9V12.8"
      stroke={bg}
      strokeWidth="1.9"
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
      d="M11 9L6 14M6 14H9.8M6 14V10.2"
      stroke={bg}
      strokeWidth="1.9"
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

