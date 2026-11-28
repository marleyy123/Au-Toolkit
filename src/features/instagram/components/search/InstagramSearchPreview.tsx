import React from 'react';
import { DEFAULT_AVATAR } from '../../../../data/defaultTemplates';
import { getInstagramThemeStyle } from '../../instagramThemes';
import { InstagramSearchData } from './InstagramSearchForm';
import { InlineEditableText } from '../../../../components/InlinePreviewControls';
import { ArrowLeft, Search, X, BadgeCheck, Home, PlusSquare, Clapperboard, User } from 'lucide-react';

interface Props {
  data: InstagramSearchData;
  previewRef?: React.RefObject<HTMLDivElement | null>;
  onChange?: (updated: InstagramSearchData) => void;
}

export const InstagramSearchPreview: React.FC<Props> = ({ data, previewRef, onChange }) => {
  const igTheme = getInstagramThemeStyle(data?.theme);
  const results = data?.recentSearches?.length
    ? data.recentSearches
    : [
        { id: '1', username: 'alex_au', subtitle: 'Alex • Following', avatar: DEFAULT_AVATAR, verified: true },
        { id: '2', username: 'mina.kim', subtitle: 'Mina Kim', avatar: DEFAULT_AVATAR, verified: false },
      ];

  return (
    <div
      ref={previewRef}
      id="export-ig-search"
      className={`w-[390px] min-w-[390px] max-w-[390px] mx-auto font-sans select-none overflow-hidden ${igTheme.bgClass} ${igTheme.textClass}`}
      style={{ borderRadius: 'var(--preview-corner-radius, 0px)' }}
    >
      {/* Search Bar */}
      <div className="px-3 py-3 flex items-center gap-2.5">
        <ArrowLeft className="w-5 h-5 shrink-0" />
        <div className={`flex-1 flex items-center gap-2 px-3 py-2 rounded-xl ${igTheme.cardClass} border ${igTheme.borderClass}`}>
          <Search className={`w-4 h-4 shrink-0 ${igTheme.subtextClass}`} />
          <div className="flex-1 text-[14px]">
            <InlineEditableText
              value={data?.query || ''}
              placeholder="Search"
              onChange={onChange ? (v) => onChange({ ...data, query: v }) : undefined}
            />
          </div>
          {data?.query && <X className={`w-4 h-4 shrink-0 ${igTheme.subtextClass}`} />}
        </div>
      </div>

      {/* Filter Tabs */}
      <div className={`px-3 pb-2 flex items-center gap-2 border-b ${igTheme.borderClass} text-xs font-semibold`}>
        {(['Top', 'Accounts', 'Audio', 'Tags', 'Places'] as const).map((tab, idx) => (
          <span
            key={tab}
            className={`px-3 py-1 rounded-lg ${
              idx === 0 ? 'bg-purple-600 text-white' : `${igTheme.cardClass} ${igTheme.subtextClass}`
            }`}
          >
            {tab}
          </span>
        ))}
      </div>

      {/* Results List */}
      <div className="p-3 space-y-3 min-h-[280px]">
        <div className="flex items-center justify-between text-xs font-bold">
          <span>Recent</span>
          <span className="text-[#0095f6]">See all</span>
        </div>
        {results.map((item, idx) => (
          <div key={item.id || idx} className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <img src={item.avatar || DEFAULT_AVATAR} alt="" className="w-11 h-11 rounded-full object-cover shrink-0" />
              <div className="min-w-0">
                <div className="flex items-center gap-1 text-[13.5px] font-bold truncate">
                  <InlineEditableText
                    value={item.username}
                    onChange={
                      onChange
                        ? (v) => {
                            const next = [...results];
                            next[idx] = { ...next[idx], username: v };
                            onChange({ ...data, recentSearches: next });
                          }
                        : undefined
                    }
                  />
                  {item.verified && <BadgeCheck className="w-3.5 h-3.5 text-[#0095f6] shrink-0" />}
                </div>
                <div className={`text-[12px] truncate ${igTheme.subtextClass}`}>
                  <InlineEditableText
                    value={item.subtitle}
                    onChange={
                      onChange
                        ? (v) => {
                            const next = [...results];
                            next[idx] = { ...next[idx], subtitle: v };
                            onChange({ ...data, recentSearches: next });
                          }
                        : undefined
                    }
                  />
                </div>
              </div>
            </div>
            <X className={`w-4 h-4 shrink-0 ${igTheme.subtextClass}`} />
          </div>
        ))}
      </div>

      {/* Bottom Nav */}
      <div className={`px-6 py-2.5 border-t ${igTheme.borderClass} flex items-center justify-between`}>
        <Home className="w-6 h-6 opacity-75" />
        <Search className="w-6 h-6" />
        <PlusSquare className="w-6 h-6 opacity-75" />
        <Clapperboard className="w-6 h-6 opacity-75" />
        <User className="w-6 h-6 opacity-75" />
      </div>
    </div>
  );
};
