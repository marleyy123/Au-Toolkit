import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { InstagramStoryData } from '../../../../../types';
import { useLanguage } from '../../../../../context/LanguageContext';

interface Props {
  data: InstagramStoryData;
  updateField: <K extends keyof InstagramStoryData>(key: K, value: InstagramStoryData[K]) => void;
}

export const InstagramStoryReplyTab: React.FC<Props> = ({ data, updateField }) => {
  const { isId } = useLanguage();

  return (
    <>
      <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3 shadow-xs">
        <h3 className="text-xs font-black uppercase tracking-wider text-slate-400">
          {isId ? 'Tema Tampilan Story' : 'Story Theme'}
        </h3>
        <div className="flex bg-slate-100 p-1 rounded-lg border border-slate-200">
          <button
            type="button"
            onClick={() => updateField('theme', 'light')}
            className={`flex-1 py-1.5 text-xs font-bold rounded-md flex items-center justify-center space-x-1.5 transition-all cursor-pointer ${
              data.theme === 'light'
                ? 'bg-purple-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Sun className="w-3.5 h-3.5" />
            <span>Light</span>
          </button>
          <button
            type="button"
            onClick={() => updateField('theme', 'dark')}
            className={`flex-1 py-1.5 text-xs font-bold rounded-md flex items-center justify-center space-x-1.5 transition-all cursor-pointer ${
              (data.theme || 'dark') !== 'light'
                ? 'bg-purple-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Moon className="w-3.5 h-3.5" />
            <span>Dark</span>
          </button>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3 shadow-xs">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-400">{isId ? 'Balasan Cerita' : 'Story Reply'}</h3>
            <p className="text-[11px] text-slate-500 font-medium">{isId ? 'Tampilan penuh balasan cerita dengan reaksi cepat dan keyboard iOS' : 'Full story reply view with quick reaction and iOS keyboard'}</p>
          </div>
          <label className="flex items-center space-x-2 cursor-pointer bg-purple-50 border border-purple-200 px-3 py-1.5 rounded-xl text-purple-700 font-bold text-xs shadow-2xs">
            <input
              type="checkbox"
              checked={!!data.isStoryReplyMode}
              onChange={(e) => updateField('isStoryReplyMode', e.target.checked)}
              className="rounded text-purple-600 focus:ring-0 w-4 h-4 accent-purple-600"
            />
            <span>{isId ? 'Aktifkan Balasan Cerita' : 'Enable Story Reply'}</span>
          </label>
        </div>

        {data.isStoryReplyMode && (
          <div className="space-y-3 pt-3 border-t border-slate-100">
            <div>
              <label className="text-xs font-bold text-slate-800 block mb-1">
                {isId ? 'Teks Pesan Balasan ("Kirim pesan...")' : 'Reply Message Text ("Send message...")'}
              </label>
              <input
                type="text"
                value={data.replyMessageText ?? ''}
                onChange={(e) => updateField('replyMessageText', e.target.value)}
                placeholder="Your text goes here..."
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <label className="flex items-center space-x-2 cursor-pointer bg-slate-50 border border-slate-200 p-2.5 rounded-lg text-slate-700 font-semibold text-xs">
                <input
                  type="checkbox"
                  checked={data.showQuickReactions !== false}
                  onChange={(e) => updateField('showQuickReactions', e.target.checked)}
                  className="rounded text-purple-600 focus:ring-0 accent-purple-600"
                />
                <span>{isId ? 'Tampilkan Emoji Reaksi Cepat (Kisi 6)' : 'Show Quick Reaction Emojis (6 Grid)'}</span>
              </label>

              <label className="flex items-center space-x-2 cursor-pointer bg-slate-50 border border-slate-200 p-2.5 rounded-lg text-slate-700 font-semibold text-xs">
                <input
                  type="checkbox"
                  checked={data.showKeyboard !== false}
                  onChange={(e) => updateField('showKeyboard', e.target.checked)}
                  className="rounded text-purple-600 focus:ring-0 accent-purple-600"
                />
                <span>{isId ? 'Tampilkan Mockup Keyboard iOS' : 'Show iOS Keyboard Mockup'}</span>
              </label>
            </div>

            {data.showKeyboard !== false && (
              <div>
                <label className="text-xs font-bold text-slate-800 block mb-1">
                  {isId ? 'Mode Tema' : 'Theme Mode'}
                </label>
                <div className="flex space-x-2">
                  {(['light', 'dark'] as ('light' | 'dark')[]).map((kTheme) => (
                    <button
                      key={kTheme}
                      type="button"
                      onClick={() => updateField('keyboardTheme', kTheme)}
                      className={`flex-1 py-1.5 px-3 rounded-lg border text-xs font-bold flex items-center justify-center space-x-2 transition-all cursor-pointer ${
                        (data.keyboardTheme || data.theme || 'dark') === kTheme
                          ? 'bg-purple-600 text-white border-purple-600 shadow-xs'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {kTheme === 'light' ? (
                        <>
                          <Sun className="w-3.5 h-3.5" />
                          <span>{isId ? 'Terang' : 'Light'}</span>
                        </>
                      ) : (
                        <>
                          <Moon className="w-3.5 h-3.5" />
                          <span>{isId ? 'Gelap' : 'Dark'}</span>
                        </>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
};
