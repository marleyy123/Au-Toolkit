import React from 'react';
import { Settings } from 'lucide-react';
import { TikTokLiveData } from '../../../../../types';
import { useLanguage } from '../../../../../context/LanguageContext';

interface Props {
  data: TikTokLiveData;
  updateField: <K extends keyof TikTokLiveData>(field: K, value: TikTokLiveData[K]) => void;
}

export const TikTokLiveControlsTab: React.FC<Props> = ({ data, updateField }) => {
  const { language } = useLanguage();
  const isId = language === 'id';
  const commentPlaceholderValue = data.commentPlaceholder || '';

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xs space-y-4">
      <div className="flex items-center space-x-2 pb-2 border-b border-slate-100 dark:border-slate-800">
        <Settings className="w-4 h-4 text-purple-600 dark:text-purple-400" />
        <h3 className="font-bold text-sm text-slate-900 dark:text-white">
          {isId ? '5. Kontrol Bawah & Floating Hearts' : '5. Bottom Bar Controls & Floating Hearts'}
        </h3>
      </div>

      <div className="space-y-3">
        <div>
          <label className="text-xs font-medium text-slate-700 dark:text-slate-300 block mb-1">
            {isId ? 'Placeholder Kolom Ketik' : 'Comment Placeholder'}
          </label>
          <input
            type="text"
            value={commentPlaceholderValue}
            onChange={(e) => updateField('commentPlaceholder', e.target.value)}
            placeholder="Add comment..."
            className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-purple-500 outline-none"
          />
        </div>

        <div className="p-3 bg-slate-50 dark:bg-slate-800/80 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2.5">
          <div className="flex items-center justify-between">
            <label className="flex items-center space-x-2 text-xs font-bold text-slate-800 dark:text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={data.showFloatingHearts !== false}
                onChange={(e) => updateField('showFloatingHearts', e.target.checked)}
                className="rounded text-purple-600 accent-purple-600"
              />
              <span>Floating Reaction Hearts</span>
            </label>

            {data.showFloatingHearts !== false && (
              <span className="text-xs font-bold text-purple-600 dark:text-purple-400">
                {data.floatingHeartsCount ?? 6} hearts
              </span>
            )}
          </div>

          {data.showFloatingHearts !== false && (
            <div className="space-y-2 pt-1 border-t border-slate-200/60 dark:border-slate-700/60">
              <div className="flex items-center gap-3">
                <span className="text-[11px] text-slate-500">
                  {isId ? 'Atur Jumlah Hati:' : 'Hearts Count:'}
                </span>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={data.floatingHeartsCount ?? 6}
                  onChange={(e) => updateField('floatingHeartsCount', Number(e.target.value))}
                  className="flex-1 accent-purple-600 cursor-pointer"
                />
              </div>
              <div className="flex items-center justify-end gap-1.5">
                <button
                  type="button"
                  onClick={() => updateField('floatingHeartsCount', 2)}
                  className={`px-2.5 py-1 text-[11px] font-semibold rounded-lg transition-all cursor-pointer border ${
                    (data.floatingHeartsCount ?? 6) <= 3
                      ? 'bg-purple-600 text-white border-purple-600 shadow-xs font-bold'
                      : 'bg-white text-slate-800 border-slate-200 dark:bg-white dark:text-slate-800 dark:border-slate-300 hover:bg-slate-50 shadow-2xs'
                  }`}
                >
                  Few (2)
                </button>
                <button
                  type="button"
                  onClick={() => updateField('floatingHeartsCount', 6)}
                  className={`px-2.5 py-1 text-[11px] font-semibold rounded-lg transition-all cursor-pointer border ${
                    (data.floatingHeartsCount ?? 6) > 3 && (data.floatingHeartsCount ?? 6) <= 7
                      ? 'bg-purple-600 text-white border-purple-600 shadow-xs font-bold'
                      : 'bg-white text-slate-800 border-slate-200 dark:bg-white dark:text-slate-800 dark:border-slate-300 hover:bg-slate-50 shadow-2xs'
                  }`}
                >
                  Medium (6)
                </button>
                <button
                  type="button"
                  onClick={() => updateField('floatingHeartsCount', 10)}
                  className={`px-2.5 py-1 text-[11px] font-semibold rounded-lg transition-all cursor-pointer border ${
                    (data.floatingHeartsCount ?? 6) > 7
                      ? 'bg-purple-600 text-white border-purple-600 shadow-xs font-bold'
                      : 'bg-white text-slate-800 border-slate-200 dark:bg-white dark:text-slate-800 dark:border-slate-300 hover:bg-slate-50 shadow-2xs'
                  }`}
                >
                  Many (10)
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
          <label className="flex items-center space-x-2 text-xs text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={data.showGuestButton !== false}
              onChange={(e) => updateField('showGuestButton', e.target.checked)}
              className="rounded text-purple-600 accent-purple-600"
            />
            <span className="truncate">Guest</span>
          </label>

          <label className="flex items-center space-x-2 text-xs text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={data.showRoseButton !== false}
              onChange={(e) => updateField('showRoseButton', e.target.checked)}
              className="rounded text-purple-600 accent-purple-600"
            />
            <span className="truncate">Rose</span>
          </label>

          <label className="flex items-center space-x-2 text-xs text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={data.showGiftButton !== false}
              onChange={(e) => updateField('showGiftButton', e.target.checked)}
              className="rounded text-purple-600 accent-purple-600"
            />
            <span className="truncate">Gift</span>
          </label>

          <label className="flex items-center space-x-2 text-xs text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={data.showShareButton !== false}
              onChange={(e) => updateField('showShareButton', e.target.checked)}
              className="rounded text-purple-600 accent-purple-600"
            />
            <span className="truncate">Share</span>
          </label>
        </div>
      </div>
    </div>
  );
};
