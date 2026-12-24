import React from 'react';
import { LayoutGrid, Monitor, Moon, Smartphone, Sun } from 'lucide-react';
import { YouTubeWatchData } from '../../../types';
import { FormSectionCard, FORM_LABEL_CLS } from '../../../components/FormSectionUI';

interface YouTubeWatchDisplayTabProps {
  data: YouTubeWatchData;
  isId: boolean;
  currentAspectRatio: '9:16' | '4:5' | '1:1';
  updateField: <K extends keyof YouTubeWatchData>(key: K, value: YouTubeWatchData[K]) => void;
}

export const YouTubeWatchDisplayTab: React.FC<YouTubeWatchDisplayTabProps> = ({
  data,
  isId,
  currentAspectRatio,
  updateField,
}) => (
  <FormSectionCard
    title={isId ? 'Mode Layar & Rasio Preview' : 'Preview Mode & Aspect Ratio'}
    icon={<LayoutGrid className="w-3.5 h-3.5" />}
  >
    <div>
      <label className={FORM_LABEL_CLS}>
        {isId ? 'Mode Tema (Light / Dark)' : 'Theme Mode (Light / Dark)'}
      </label>
      <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg border border-slate-200 dark:border-slate-700">
        <button
          type="button"
          onClick={() => updateField('theme', 'light')}
          className={`flex-1 py-1.5 px-2 text-xs font-bold rounded-md flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
            (data.theme || 'light') === 'light'
              ? 'bg-purple-600 text-white'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
          }`}
        >
          <Sun className="w-3.5 h-3.5" />
          <span>{isId ? 'Terang' : 'Light'}</span>
        </button>
        <button
          type="button"
          onClick={() => updateField('theme', 'dark')}
          className={`flex-1 py-1.5 px-2 text-xs font-bold rounded-md flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
            data.theme === 'dark'
              ? 'bg-purple-600 text-white'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
          }`}
        >
          <Moon className="w-3.5 h-3.5" />
          <span>{isId ? 'Gelap' : 'Dark'}</span>
        </button>
      </div>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <div>
        <label className={FORM_LABEL_CLS}>
          {isId ? 'Mode Perangkat' : 'Device Mode'}
        </label>
        <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg border border-slate-200 dark:border-slate-700">
          <button
            type="button"
            onClick={() => updateField('viewMode', 'mobile')}
            className={`flex-1 py-1.5 px-2 text-xs font-bold rounded-md flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
              (data.viewMode || 'mobile') === 'mobile'
                ? 'bg-purple-600 text-white'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>{isId ? 'HP' : 'Mobile'}</span>
          </button>
          <button
            type="button"
            onClick={() => updateField('viewMode', 'desktop')}
            className={`flex-1 py-1.5 px-2 text-xs font-bold rounded-md flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
              data.viewMode === 'desktop'
                ? 'bg-purple-600 text-white'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            <span>Desktop</span>
          </button>
        </div>
      </div>

      {(data.viewMode || 'mobile') === 'mobile' && (
        <div>
          <label className={FORM_LABEL_CLS}>
            {isId ? 'Rasio Smartphone' : 'Mobile Aspect Ratio'}
          </label>
          <div className="grid grid-cols-3 gap-1.5">
            {(['9:16', '4:5', '1:1'] as const).map((ratio) => (
              <button
                key={ratio}
                type="button"
                onClick={() => updateField('aspectRatio', ratio)}
                className={`py-1.5 px-2 rounded-lg border text-xs font-bold transition-colors cursor-pointer text-center ${
                  currentAspectRatio === ratio
                    ? 'bg-purple-600 text-white border-purple-600'
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                {ratio}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  </FormSectionCard>
);
