import React from 'react';
import { YouTubeChannelData } from '../../../types';
import { FormSectionCard, FORM_LABEL_CLS } from '../../../components/FormSectionUI';
import { Image as ImageIcon, Sun, Moon } from 'lucide-react';

interface Props {
  data: YouTubeChannelData;
  isId: boolean;
  t: (key: string, fallback?: string) => string;
  updateField: <K extends keyof YouTubeChannelData>(key: K, value: YouTubeChannelData[K]) => void;
}

export const ChannelDisplayTab: React.FC<Props> = ({ data, isId, t, updateField }) => (
  <FormSectionCard
    title={isId ? 'Rasio Layar & Tema' : 'Aspect Ratio & Theme'}
    icon={<ImageIcon className="w-3.5 h-3.5" />}
  >
    <div>
      <label className={FORM_LABEL_CLS}>
        {t('common.aspectRatio', 'Canvas Aspect Ratio')}
      </label>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {(['9:16', '1:1', '4:5', '16:9'] as const).map((ratio) => (
          <button
            key={ratio}
            type="button"
            onClick={() => updateField('aspectRatio', ratio)}
            className={`py-1.5 px-2 rounded-lg border text-xs font-bold transition-colors cursor-pointer text-center ${
              (data.aspectRatio || '9:16') === ratio
                ? 'bg-purple-600 text-white border-purple-600'
                : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
          >
            {ratio === '9:16'
              ? (isId ? '9:16 (HP Penuh)' : '9:16 (Mobile Full)')
              : ratio === '1:1'
              ? (isId ? '1:1 (Persegi)' : '1:1 (Square)')
              : ratio === '4:5'
              ? '4:5 (Post)'
              : (isId ? '16:9 (Lanskap)' : '16:9 (Landscape)')}
          </button>
        ))}
      </div>
    </div>

    <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
      <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
        {isId ? 'Mode Tema (Light / Dark)' : 'Theme Mode (Light / Dark)'}
      </span>
      <div className="flex bg-slate-100 dark:bg-slate-800 p-0.5 rounded-lg border border-slate-200 dark:border-slate-700">
        <button
          type="button"
          onClick={() => updateField('theme', 'light')}
          className={`px-3 py-1 text-xs font-bold rounded-md transition-colors cursor-pointer flex items-center gap-1.5 ${
            (data.theme || 'light') === 'light'
              ? 'bg-purple-600 text-white'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          <Sun className="w-3.5 h-3.5" />
          <span>{isId ? 'Terang' : 'Light'}</span>
        </button>
        <button
          type="button"
          onClick={() => updateField('theme', 'dark')}
          className={`px-3 py-1 text-xs font-bold rounded-md transition-colors cursor-pointer flex items-center gap-1.5 ${
            (data.theme || 'light') === 'dark'
              ? 'bg-purple-600 text-white'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          <Moon className="w-3.5 h-3.5" />
          <span>{isId ? 'Gelap' : 'Dark'}</span>
        </button>
      </div>
    </div>
  </FormSectionCard>
);
