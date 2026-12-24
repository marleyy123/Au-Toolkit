import React from 'react';
import { Layout, MessageSquare, Moon, Sun, Users } from 'lucide-react';
import { InstagramDMData } from '../../../../../types';
import { ImageUploader } from '../../../../../components/FormControls';
import { Select } from '../../../../../components/ui/Select';
import { renderIosEmojis } from '../../../../../utils/emojiUtils';
import { useLanguage } from '../../../../../context/LanguageContext';

interface Props {
  data: InstagramDMData;
  onChange: (data: InstagramDMData) => void;
  updateField: <K extends keyof InstagramDMData>(field: K, value: InstagramDMData[K]) => void;
  isCustomThemeActive: boolean;
}

export const InstagramDMHeaderTab: React.FC<Props> = ({
  data,
  onChange,
  updateField,
  isCustomThemeActive,
}) => {
  const { t, isId } = useLanguage();

  return (
    <>
      {/* 1. Account Info & UI Theme */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-4 shadow-sm">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center space-x-2">
            <MessageSquare className="w-4 h-4 text-purple-600" />
            <span>Direct Message Account Settings</span>
          </h3>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Username
            </label>
            <input
              type="text"
              value={data.username || ''}
              onChange={(e) => updateField('username', e.target.value)}
              placeholder="username"
              className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-purple-500 font-normal"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Display Name
            </label>
            <input
              type="text"
              value={data.name || ''}
              onChange={(e) => updateField('name', e.target.value)}
              placeholder="Name"
              className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-purple-500"
            />
          </div>
        </div>

        <ImageUploader
          label="Header Profile Picture"
          value={data.avatar || ''}
          onChange={(url) => updateField('avatar', url)}
        />

        <ImageUploader
          label="Custom Chat Wallpaper (HD / Tajam & Bebas Blur)"
          value={data.customWallpaper || ''}
          onChange={(url) => updateField('customWallpaper', url)}
          onClear={() => updateField('customWallpaper', '')}
          aspectHint="Full Container Background (Tajam & Jernih)"
          allow916={true}
          skipCompression={true}
          maxOutputDimension={2560}
          quality={0.96}
        />

        <div className="grid grid-cols-2 gap-3 pt-1">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Verified Badge
            </label>
            <Select
              value={data.verified === 'none' || !data.verified ? 'none' : 'ig-blue'}
              onValueChange={(value) => updateField('verified', value as any)}
              className="w-full bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 focus:outline-none focus:border-purple-500 cursor-pointer"
            >
              <option value="none">None</option>
              <option value="ig-blue">Instagram Blue Verified</option>
            </Select>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-semibold text-slate-700">
                {t('theme.mode')}
              </label>
              {isCustomThemeActive && (
                <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200">
                  Custom Theme Mode
                </span>
              )}
            </div>
            <div className={`flex rounded-lg overflow-hidden border border-slate-200 bg-slate-100 p-1 transition-all ${
              isCustomThemeActive ? 'opacity-40 pointer-events-none grayscale' : ''
            }`}>
              <button
                type="button"
                disabled={isCustomThemeActive}
                onClick={() => updateField('theme', 'light')}
                className={`flex-1 py-1 text-xs font-medium rounded-md flex items-center justify-center space-x-1 transition-all ${
                  data.theme === 'light' && !isCustomThemeActive
                    ? 'bg-purple-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                } ${isCustomThemeActive ? 'cursor-not-allowed' : 'cursor-pointer'}`}
              >
                <Sun className="w-3.5 h-3.5" />
                <span>{t('theme.light')}</span>
              </button>
              <button
                type="button"
                disabled={isCustomThemeActive}
                onClick={() => updateField('theme', 'dark')}
                className={`flex-1 py-1 text-xs font-medium rounded-md flex items-center justify-center space-x-1 transition-all ${
                  data.theme === 'dark' && !isCustomThemeActive
                    ? 'bg-purple-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                } ${isCustomThemeActive ? 'cursor-not-allowed' : 'cursor-pointer'}`}
              >
                <Moon className="w-3.5 h-3.5" />
                <span>{t('theme.dark')}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Active Status */}
        <div className="pt-2 border-t border-slate-200 space-y-2">
          <div className="flex items-center justify-between">
            <label className="flex items-center space-x-2 text-xs font-normal text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={data.isActiveNow ?? false}
                onChange={(e) => updateField('isActiveNow', e.target.checked)}
                className="rounded border-slate-300 bg-white text-purple-600 focus:ring-0 accent-purple-600"
              />
              <span>Active Status (Green Dot)</span>
            </label>
            <span className="text-[11px] text-slate-500 font-normal">Header Sub-text</span>
          </div>

          <div>
            <input
              type="text"
              value={data.activeStatusText || ''}
              onChange={(e) => updateField('activeStatusText', e.target.value)}
              placeholder="e.g. Active now, Active 2h ago"
              className="w-full bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500 font-normal"
            />
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            {['Active now', 'Active 15m ago', 'Active 1h ago', 'Active 2h ago', 'Active yesterday'].map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => {
                  onChange({
                    ...data,
                    isActiveNow: status === 'Active now',
                    activeStatusText: status,
                  });
                }}
                className={`px-2 py-0.5 text-[10px] font-normal rounded-md border transition-all cursor-pointer ${
                  data.activeStatusText === status
                    ? 'bg-purple-100 text-purple-700 border-purple-300'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {/* Profile Card at top of chat feed */}
        <div className="pt-3 border-t border-slate-200 space-y-3">
          <label className="flex items-center space-x-2 text-xs font-bold text-slate-800 cursor-pointer">
            <input
              type="checkbox"
              checked={data.showProfileCard === true}
              onChange={(e) => updateField('showProfileCard', e.target.checked)}
              className="rounded border-slate-300 bg-white text-purple-600 focus:ring-0 accent-purple-600"
            />
            <span>Show Profile Card at Top of Chat Feed</span>
          </label>

          {data.showProfileCard === true && (
            <div className="space-y-2.5 pl-5 border-l-2 border-purple-200">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Followers Count
                  </label>
                  <input
                    type="text"
                    value={data.followersCount || ''}
                    onChange={(e) => updateField('followersCount', e.target.value)}
                    placeholder="e.g. 1.2K"
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Posts Count
                  </label>
                  <input
                    type="text"
                    value={data.postsCount || ''}
                    onChange={(e) => updateField('postsCount', e.target.value)}
                    placeholder="e.g. 42"
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Relationship Status Subtitle
                </label>
                <Select
                  value={data.profileSubtitle || "You don't follow each other on Instagram"}
                  onValueChange={(value) => updateField('profileSubtitle', value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500 cursor-pointer"
                >
                  <option value="You don't follow each other on Instagram">
                    You don't follow each other on Instagram
                  </option>
                  <option value="You follow each other on Instagram">
                    You follow each other on Instagram
                  </option>
                </Select>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 2. Aspect Ratio & Group Chat Mode */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-4 shadow-sm">
        <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center space-x-2">
          <Layout className="w-4 h-4 text-purple-600" />
          <span>Container & Chat Modes</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Container Aspect Ratio
            </label>
            <div className="flex rounded-lg overflow-hidden border border-slate-200 bg-slate-100 p-1 gap-1">
              {(['1:1', '4:5', '9:16'] as const).map((ratio) => (
                <button
                  key={ratio}
                  type="button"
                  onClick={() => updateField('aspectRatio', ratio)}
                  className={`flex-1 py-1.5 text-xs font-bold rounded-md transition-all cursor-pointer ${
                    (data.aspectRatio || '4:5') === ratio
                      ? 'bg-purple-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {ratio}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Group Chat Mode */}
        <div className="pt-2 border-t border-slate-100 space-y-2">
          <label className="flex items-center space-x-2 text-xs font-bold text-slate-800 cursor-pointer">
            <input
              type="checkbox"
              checked={data.isGroupChat ?? false}
              onChange={(e) => updateField('isGroupChat', e.target.checked)}
              className="rounded border-slate-300 bg-white text-purple-600 focus:ring-0 w-4 h-4 accent-purple-600"
            />
            <span className="flex items-center space-x-1.5">
              <Users className="w-4 h-4 text-purple-600" />
              <span>Group Chat Mode</span>
            </span>
          </label>

          {data.isGroupChat && (
            <div className="space-y-2.5 pl-6 pt-1 animate-fadeIn">
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Group Members / Subtitle
                </label>
                <input
                  type="text"
                  value={data.groupMembers || ''}
                  onChange={(e) => updateField('groupMembers', e.target.value)}
                  placeholder="username, username, username"
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <p className="text-[10px] text-slate-500 mt-0.5">
                  List of group member names shown below the header & inside draft sender picker.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <ImageUploader
                  label={isId ? 'Foto Grup 1' : 'Group Avatar 1'}
                  value={data.groupAvatars?.[0] || data.avatar || ''}
                  onChange={(url) =>
                    onChange({
                      ...data,
                      avatar: url,
                      groupAvatars: [url, data.groupAvatars?.[1] || ''],
                    })
                  }
                  cropShape="round"
                />
                <ImageUploader
                  label={isId ? 'Foto Grup 2 (Dual Avatar)' : 'Group Avatar 2 (Dual Avatar)'}
                  value={data.groupAvatars?.[1] || ''}
                  onChange={(url) =>
                    onChange({
                      ...data,
                      groupAvatars: [data.groupAvatars?.[0] || data.avatar || '', url],
                    })
                  }
                  cropShape="round"
                />
              </div>
            </div>
          )}
        </div>

        {/* Message Request Mode */}
        <div className="pt-2 border-t border-slate-100 space-y-3">
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-[11px] font-semibold text-slate-700">
                {isId ? 'Teks Placeholder Input Bawah' : 'Bottom Input Placeholder / Text'}
              </label>
              <div className="flex items-center gap-1">
                {['❤️', '😂', '🔥', '✨', '💬'].map((emoji) => (
                  <button
                    key={emoji}
                    type="button"
                    onClick={() => updateField('bottomInputText', `${data.bottomInputText ?? ''}${emoji}`)}
                    className="hover:scale-125 transition-transform cursor-pointer px-0.5 text-xs inline-flex items-center"
                    title={`Insert ${emoji}`}
                  >
                    {renderIosEmojis(emoji)}
                  </button>
                ))}
              </div>
            </div>
            <input
              type="text"
              value={data.bottomInputText ?? ''}
              onChange={(e) => updateField('bottomInputText', e.target.value)}
              placeholder={isId ? 'Pesan...' : 'Message...'}
              className="w-full bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="flex items-center space-x-2 text-[11px] font-semibold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={data.showSeenStatus !== false}
                onChange={(e) => {
                  const checked = e.target.checked;
                  const lastOutgoingIndex = (data.messages || []).reduce(
                    (lastIndex, message, messageIndex) => message.sender === 'outgoing' ? messageIndex : lastIndex,
                    -1,
                  );
                  const messages = (data.messages || []).map((message, messageIndex) =>
                    messageIndex === lastOutgoingIndex ? { ...message, showSeen: checked } : message,
                  );
                  onChange({ ...data, showSeenStatus: checked, messages });
                }}
                className="rounded border-slate-300 bg-white text-purple-600 focus:ring-0 w-3.5 h-3.5 accent-purple-600 cursor-pointer"
              />
              <span>{isId ? 'Tampilkan status dilihat' : 'Show seen status'}</span>
            </label>
            {data.showSeenStatus !== false && (
              <input
                type="text"
                value={data.seenText === 'Seen 56m ago' || data.seenText === 'Dilihat 56m lalu' ? '' : (data.seenText ?? '')}
                onChange={(e) => {
                  const value = e.target.value;
                  const lastOutgoingIndex = (data.messages || []).reduce(
                    (lastIndex, message, messageIndex) => message.sender === 'outgoing' ? messageIndex : lastIndex,
                    -1,
                  );
                  const messages = (data.messages || []).map((message, messageIndex) =>
                    messageIndex === lastOutgoingIndex ? { ...message, showSeen: true, seenText: value } : message,
                  );
                  onChange({ ...data, showSeenStatus: true, seenText: value, messages });
                }}
                placeholder="Seen 56m ago"
                className="w-full bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            )}
          </div>

          <label className="flex items-center space-x-2 text-xs font-bold text-slate-800 cursor-pointer">
            <input
              type="checkbox"
              checked={data.showMessageRequestPrompt ?? false}
              onChange={(e) => updateField('showMessageRequestPrompt', e.target.checked)}
              className="rounded border-slate-300 bg-white text-purple-600 focus:ring-0 w-4 h-4 accent-purple-600"
            />
            <span>Show Message Request</span>
          </label>
        </div>
      </div>
    </>
  );
};
