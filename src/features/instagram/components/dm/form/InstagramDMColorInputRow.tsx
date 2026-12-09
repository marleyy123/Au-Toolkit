import React from 'react';
import { Trash2 } from 'lucide-react';
import { toHexForPicker } from '../../../../../utils/colorUtils';

interface ColorInputRowProps {
  label: string;
  value?: string;
  defaultHex: string;
  onChange: (val: string) => void;
  onClear: () => void;
}

export const InstagramDMColorInputRow: React.FC<ColorInputRowProps> = ({
  label,
  value,
  defaultHex,
  onChange,
  onClear,
}) => {
  const currentVal = value ?? '';
  const isFilled = Boolean(currentVal.trim());

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300 truncate">
          {label}
        </label>
        {isFilled && (
          <button
            type="button"
            onClick={onClear}
            className="text-[10px] text-slate-400 hover:text-red-500 transition-colors font-mono cursor-pointer px-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800"
            title="Kosongkan warna"
          >
            Clear
          </button>
        )}
      </div>
      <div className="flex items-center space-x-2">
        <input
          type="color"
          value={toHexForPicker(currentVal, defaultHex)}
          onChange={(e) => onChange(e.target.value)}
          className="w-8 h-8 rounded border border-slate-300 dark:border-slate-600 cursor-pointer shrink-0 p-0 bg-transparent"
        />
        <div className="relative flex-1">
          <input
            type="text"
            value={currentVal}
            placeholder={defaultHex}
            onChange={(e) => onChange(e.target.value)}
            className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg pl-2 pr-7 py-1 text-xs text-slate-900 dark:text-slate-100 font-mono focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          {isFilled && (
            <button
              type="button"
              onClick={onClear}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500 p-0.5 rounded cursor-pointer transition-colors"
              title="Kosongkan / Clear"
            >
              <Trash2 className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
