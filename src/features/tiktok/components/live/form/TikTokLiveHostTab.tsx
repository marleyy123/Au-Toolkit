import React from 'react';
import { Plus, Radio, Tag, Trash2, Users } from 'lucide-react';
import { TikTokLiveData } from '../../../../../types';
import { ImageUploader } from '../../../../../components/FormControls';
import { useLanguage } from '../../../../../context/LanguageContext';
import { TikTokLiveMediaControls } from '../TikTokLiveMediaControls';

interface Props {
  data: TikTokLiveData;
  onChange: (data: TikTokLiveData) => void;
  updateField: <K extends keyof TikTokLiveData>(field: K, value: TikTokLiveData[K]) => void;
}

export const TikTokLiveHostTab: React.FC<Props> = ({ data, onChange, updateField }) => {
  const { language } = useLanguage();
  const isId = language === 'id';

  const hostUsernameValue = data.username || '';
  const hostJoinValue = data.joinButtonText || '';
  const viewerCountValue = data.viewerCount || '';
  const likeCountValue = data.likeCount || '';
  const dailyRankingValue = data.dailyRankingText || '';
  const newRoundValue = data.newRoundText || '';

  return (
    <>
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex items-center space-x-2 pb-2 border-b border-slate-100 dark:border-slate-800">
          <Radio className="w-4 h-4 text-purple-600 dark:text-purple-400" />
          <h3 className="font-bold text-sm text-slate-900 dark:text-white">
            {isId ? '1. Media LIVE & Profil Host' : '1. LIVE Media & Host Profile'}
          </h3>
        </div>

        <div className="space-y-2">
          <TikTokLiveMediaControls data={data} onChange={onChange} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <div>
            <ImageUploader
              label={isId ? 'Foto Profil Host' : 'Host Profile Photo'}
              value={data.avatarUrl || ''}
              onChange={(img) => updateField('avatarUrl', img)}
            />
          </div>
          <div className="space-y-3">
            <div>
              <label className="text-xs font-medium text-slate-700 dark:text-slate-300 block mb-1">
                {isId ? 'Username Host' : 'Host Username'}
              </label>
              <input
                type="text"
                value={hostUsernameValue}
                onChange={(e) => updateField('username', e.target.value)}
                placeholder="username"
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-purple-500 outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-700 dark:text-slate-300 block mb-1">
                {isId ? 'Jumlah Likes' : 'Likes Count'}
              </label>
              <input
                type="text"
                value={likeCountValue}
                onChange={(e) => updateField('likeCount', e.target.value)}
                placeholder="33.6K"
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-purple-500 outline-none"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <div>
            <label className="text-xs font-medium text-slate-700 dark:text-slate-300 block mb-1">
              {isId ? 'Jumlah Viewer (Pojok Kanan Atas)' : 'Viewer Count (Top Right)'}
            </label>
            <input
              type="text"
              value={viewerCountValue}
              onChange={(e) => updateField('viewerCount', e.target.value)}
              placeholder="12"
              className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-purple-500 outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                {isId ? 'Tombol Host ("Join")' : 'Host Button ("Join")'}
              </label>
              <input
                type="checkbox"
                checked={data.showJoinButton !== false}
                onChange={(e) => updateField('showJoinButton', e.target.checked)}
                className="rounded text-purple-600 accent-purple-600"
              />
            </div>
            <input
              type="text"
              value={hostJoinValue}
              onChange={(e) => updateField('joinButtonText', e.target.value)}
              placeholder="Join"
              disabled={data.showJoinButton === false}
              className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-purple-500 outline-none disabled:opacity-50"
            />
          </div>
        </div>

        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-1.5">
              <Users className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400 mt-0.5 shrink-0" />
              <div>
                <label className="text-xs font-bold text-slate-800 dark:text-slate-200 block">
                  {isId ? 'Avatar Penonton Teratas (#1, #2, #3)' : 'Top Viewer Avatars (#1, #2, #3 Supporters)'}
                </label>
                <p className="text-[10.5px] text-slate-500 dark:text-slate-400">
                  {isId
                    ? 'Avatar lingkaran & badge peringkat penonton di samping kanan host.'
                    : 'Circular avatars & rank number badges displayed next to the host avatar.'}
                </p>
              </div>
            </div>
            <div className="flex flex-col items-end gap-1.5 shrink-0">
              {(data.viewers || []).length > 0 && (
                <button
                  type="button"
                  onClick={() => updateField('viewers', [])}
                  className="bg-white hover:bg-red-50 text-red-600 border border-red-300 shadow-xs px-2.5 py-1.5 rounded-lg shrink-0 select-none active:scale-95 transition-all flex items-center justify-center gap-1.5 cursor-pointer w-full min-w-[125px]"
                  title={isId ? 'Hapus semua penonton (Clear All)' : 'Clear all viewer avatars'}
                >
                  <Trash2 className="w-3.5 h-3.5 text-red-600 shrink-0" />
                  <span className="text-xs font-bold text-red-600">Clear All</span>
                </button>
              )}
              {(data.viewers || []).length < 6 && (
                <button
                  type="button"
                  onClick={() => {
                    const currentViewers = Array.isArray(data.viewers) ? data.viewers : [];
                    const nextNum = currentViewers.length + 1;
                    const newViewer = {
                      id: 'v-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
                      avatar: '',
                      badge: nextNum === 1 ? '10+' : nextNum === 2 ? '7' : `${Math.floor(Math.random() * 8) + 1}`,
                    };
                    updateField('viewers', [...currentViewers, newViewer]);
                  }}
                  className="text-[11px] font-bold text-purple-600 hover:text-purple-700 dark:text-purple-400 cursor-pointer flex items-center justify-center gap-1.5 bg-purple-50 dark:bg-purple-950/40 px-2.5 py-1.5 rounded-lg border border-purple-200 dark:border-purple-800 shrink-0 select-none active:scale-95 transition-all w-full min-w-[125px]"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{isId ? 'Tambah Penonton' : 'Add Top Viewer'}</span>
                </button>
              )}
            </div>
          </div>

          {(!data.viewers || data.viewers.length === 0) ? (
            <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-dashed border-slate-200 dark:border-slate-700 text-center">
              <p className="text-xs text-slate-500 dark:text-slate-400 italic mb-2">
                {isId ? 'Tidak ada avatar penonton teratas (tidak muncul di preview).' : 'No top viewer avatars (hidden from preview).'}
              </p>
              <button
                type="button"
                onClick={() => {
                  updateField('viewers', [
                    { id: 'v-' + Date.now() + '-1', avatar: '', badge: '' },
                    { id: 'v-' + Date.now() + '-2', avatar: '', badge: '' },
                  ]);
                }}
                className="text-xs font-semibold text-purple-600 dark:text-purple-400 hover:underline cursor-pointer"
              >
                {isId ? '+ Tambah Penonton Default (#1 Gold & #2 Blue)' : '+ Add Default Viewers (#1 Gold & #2 Blue)'}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {(data.viewers || []).map((viewer, idx) => {
                const defaultBadge = idx === 0 ? '10+' : idx === 1 ? '7' : `${idx + 1}`;
                const badgeInputValue = viewer.badge || '';
                const displayBadgePreview = viewer.badge && viewer.badge.trim() !== '' ? viewer.badge : defaultBadge;

                return (
                  <div
                    key={viewer.id || idx}
                    className="p-3.5 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-2xl flex flex-col justify-between space-y-3 shadow-xs"
                  >
                    <div className="flex items-center justify-between pb-1.5 border-b border-slate-200/80 dark:border-slate-700/80">
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                        <span
                          className={`w-5 h-5 rounded-full text-[10px] font-mono flex items-center justify-center font-extrabold shadow-2xs ${
                            idx === 0
                              ? 'bg-amber-400 text-amber-950'
                              : idx === 1
                              ? 'bg-cyan-500 text-white'
                              : 'bg-purple-600 text-white'
                          }`}
                        >
                          #{idx + 1}
                        </span>
                        <span>
                          {idx === 0
                            ? (isId ? 'Penonton #1 (Gold)' : 'Viewer #1 (Gold)')
                            : idx === 1
                            ? (isId ? 'Penonton #2 (Cyan)' : 'Viewer #2 (Cyan)')
                            : (isId ? `Penonton #${idx + 1}` : `Viewer #${idx + 1}`)}
                        </span>
                      </span>

                      <button
                        type="button"
                        onClick={() => {
                          const updated = (data.viewers || []).filter((_, i) => i !== idx);
                          updateField('viewers', updated);
                        }}
                        className="p-1 text-slate-400 hover:text-rose-500 rounded-md transition-colors cursor-pointer flex items-center gap-1 text-[11px]"
                        title={isId ? `Hapus Penonton #${idx + 1}` : `Delete Viewer #${idx + 1}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span className="text-[10px]">{isId ? 'Hapus' : 'Delete'}</span>
                      </button>
                    </div>

                    <div className="space-y-2.5">
                      <ImageUploader
                        label={isId ? `Foto Profil Penonton #${idx + 1}` : `Viewer #${idx + 1} Profile Picture`}
                        value={viewer.avatar || ''}
                        onChange={(img) => {
                          const updated = (data.viewers || []).map((v, i) =>
                            i === idx ? { ...v, avatar: img } : v
                          );
                          updateField('viewers', updated);
                        }}
                      />

                      <div className="flex items-center gap-2.5 bg-white dark:bg-slate-900 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-0.5">
                            <label className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                              {isId ? 'Badge Rank' : 'Rank Badge'}
                            </label>
                            <span className="text-[10px] text-slate-400">
                              Preview: {defaultBadge}
                            </span>
                          </div>
                          <input
                            type="text"
                            value={badgeInputValue}
                            onChange={(e) => {
                              const updated = (data.viewers || []).map((v, i) =>
                                i === idx ? { ...v, badge: e.target.value } : v
                              );
                              updateField('viewers', updated);
                            }}
                            placeholder={defaultBadge}
                            className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs outline-none focus:ring-1 focus:ring-purple-500 font-semibold"
                          />
                        </div>

                        <div className="flex flex-col items-center justify-center shrink-0 min-w-[65px] pt-1">
                          <span className="text-[9.5px] text-slate-400 mb-1 font-medium">Badge Preview</span>
                          <span
                            className={`text-[9px] font-black rounded-full px-2 py-0.5 leading-none shadow-xs whitespace-nowrap ${
                              idx === 0
                                ? 'bg-amber-400 text-black ring-1 ring-amber-300'
                                : idx === 1
                                ? 'bg-cyan-500 text-white ring-1 ring-cyan-300'
                                : 'bg-purple-600 text-white ring-1 ring-purple-300'
                            }`}
                          >
                            {displayBadgePreview}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex items-center space-x-2 pb-2 border-b border-slate-100 dark:border-slate-800">
          <Tag className="w-4 h-4 text-purple-600 dark:text-purple-400" />
          <h3 className="font-bold text-sm text-slate-900 dark:text-white">
            {isId ? '2. Badge Atas (Ranking & New Round)' : '2. Top Badges (Ranking & New Round)'}
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                {isId ? 'Badge Kiri (Ranking)' : 'Left Badge (Ranking)'}
              </label>
              <input
                type="checkbox"
                checked={data.showDailyRanking !== false}
                onChange={(e) => updateField('showDailyRanking', e.target.checked)}
                className="rounded text-purple-600 accent-purple-600"
              />
            </div>
            <input
              type="text"
              value={dailyRankingValue}
              onChange={(e) => updateField('dailyRankingText', e.target.value)}
              placeholder="Shopping Ranking"
              disabled={data.showDailyRanking === false}
              className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-purple-500 outline-none disabled:opacity-50"
            />
            <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
              <span className="text-[10px] text-slate-400 font-medium">Icon:</span>
              {(['bag', 'fire', 'heart', 'star'] as const).map((iconKey) => {
                const activeIcon = data.rankingBadgeIcon || (dailyRankingValue === 'Daily Ranking' ? 'fire' : 'bag');
                const isSelected = activeIcon === iconKey;
                return (
                  <button
                    key={iconKey}
                    type="button"
                    onClick={() => updateField('rankingBadgeIcon', iconKey)}
                    className={`px-2 py-0.5 text-xs rounded-md transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-purple-600 text-white shadow-xs font-bold'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                    }`}
                  >
                    {iconKey === 'bag' ? '🛍️ Shopping' : iconKey === 'fire' ? '🔥 Daily' : iconKey === 'heart' ? '❤️ Favorite' : '⭐ Star'}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                {isId ? 'Badge Kanan (New Round 🎆)' : 'Right Badge (New Round 🎆)'}
              </label>
              <input
                type="checkbox"
                checked={data.showNewRound !== false}
                onChange={(e) => updateField('showNewRound', e.target.checked)}
                className="rounded text-purple-600 accent-purple-600"
              />
            </div>
            <input
              type="text"
              value={newRoundValue}
              onChange={(e) => updateField('newRoundText', e.target.value)}
              placeholder="New Round"
              disabled={data.showNewRound === false}
              className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-purple-500 outline-none disabled:opacity-50"
            />
          </div>
        </div>

        <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <button
              type="button"
              onClick={() => {
                onChange({
                  ...data,
                  dailyRankingText: 'Shopping Ranking',
                  rankingBadgeIcon: 'bag',
                  showDailyRanking: true,
                });
              }}
              className="flex-1 min-w-[200px] text-xs sm:text-sm font-bold px-8 py-2.5 bg-amber-500 hover:bg-amber-600 active:scale-95 text-amber-950 border-2 border-amber-600 rounded-xl shadow-xs cursor-pointer transition-all flex items-center justify-center gap-2 text-center whitespace-nowrap"
            >
              + 🛍️ Shopping Ranking
            </button>
            <button
              type="button"
              onClick={() => {
                onChange({
                  ...data,
                  dailyRankingText: 'Daily Ranking',
                  rankingBadgeIcon: 'fire',
                  showDailyRanking: true,
                });
              }}
              className="flex-1 min-w-[200px] text-xs sm:text-sm font-bold px-8 py-2.5 bg-rose-500 hover:bg-rose-600 active:scale-95 text-white border-2 border-rose-600 rounded-xl shadow-xs cursor-pointer transition-all flex items-center justify-center gap-2 text-center whitespace-nowrap"
            >
              + 🔥 Daily Ranking
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
