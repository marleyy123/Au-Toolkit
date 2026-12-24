import React from 'react';
import { Bell, Image as ImageIcon, Moon, Music2, Pause, Play, Sliders, Sparkles, Sun } from 'lucide-react';
import { NotificationAppPlatform, PushNotificationData } from '../../../../types';
import { ImageUploader } from '../../../../components/FormControls';
import {
  FormSectionCard,
  FORM_INPUT_CLS,
  FORM_LABEL_CLS,
  FORM_SUBBOX_CLS,
  FORM_TEXTAREA_CLS,
  FORM_TOGGLE_CHIP_CLS,
} from '../../../../components/FormSectionUI';
import { PLATFORM_OPTIONS } from './pushNotificationHelpers';

interface PushNotificationContentTabProps {
  data: PushNotificationData;
  isId: boolean;
  onChange: (updated: PushNotificationData) => void;
  updateField: <K extends keyof PushNotificationData>(key: K, value: PushNotificationData[K]) => void;
  onPlatformSelect: (plat: NotificationAppPlatform) => void;
  onApplyTemplate: (templateType: string) => void;
}

export const PushNotificationContentTab: React.FC<PushNotificationContentTabProps> = ({
  data,
  isId,
  onChange,
  updateField,
  onPlatformSelect,
  onApplyTemplate,
}) => {
  const isMusicMode =
    data.notificationMode === 'music' || Boolean(data.showMusicPlayer) || data.platform === 'music';

  return (
    <div className="space-y-4">
      <FormSectionCard
        title={isId ? 'Mode Notifikasi' : 'Notification Mode'}
        icon={<Bell className="w-3.5 h-3.5" />}
      >
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() =>
              onChange({
                ...data,
                notificationMode: 'banner',
                showMusicPlayer: false,
                platform: data.platform === 'music' ? 'whatsapp' : data.platform,
              })
            }
            className={`py-2 px-3 rounded-lg border text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              !isMusicMode
                ? 'bg-purple-600 text-white border-purple-600'
                : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
          >
            <Bell className="w-3.5 h-3.5" />
            <span>{isId ? 'Notifikasi Pesan' : 'Message Banner'}</span>
          </button>

          <button
            type="button"
            onClick={() =>
              onChange({
                ...data,
                notificationMode: 'music',
                showMusicPlayer: true,
              })
            }
            className={`py-2 px-3 rounded-lg border text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              isMusicMode
                ? 'bg-purple-600 text-white border-purple-600'
                : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
          >
            <Music2 className="w-3.5 h-3.5" />
            <span>{isId ? 'Notifikasi Musik' : 'Music Player'}</span>
          </button>
        </div>
      </FormSectionCard>

      {isMusicMode && (
        <FormSectionCard
          title={isId ? 'Pemutar Musik (Dynamic Island)' : 'Music Player (Dynamic Island)'}
          icon={<Music2 className="w-3.5 h-3.5" />}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className={FORM_LABEL_CLS}>{isId ? 'Judul Lagu' : 'Song Title'}</label>
              <input
                type="text"
                value={data.musicTitle || ''}
                onChange={(e) => updateField('musicTitle', e.target.value)}
                placeholder={isId ? 'Judul lagu...' : 'Song title...'}
                className={FORM_INPUT_CLS}
              />
            </div>

            <div>
              <label className={FORM_LABEL_CLS}>{isId ? 'Nama Artis / Penyanyi' : 'Artist Name'}</label>
              <input
                type="text"
                value={data.musicArtist || ''}
                onChange={(e) => updateField('musicArtist', e.target.value)}
                placeholder={isId ? 'Nama artis...' : 'Artist name...'}
                className={FORM_INPUT_CLS}
              />
            </div>
          </div>

          <div>
            <ImageUploader
              label={isId ? 'Cover Album' : 'Album Cover'}
              value={data.musicAlbumCoverUrl || data.musicCover || ''}
              onChange={(url) => onChange({ ...data, musicAlbumCoverUrl: url, musicCover: url })}
              cropShape="rect"
              forceAspect={1}
              aspectHint="1:1 Album Art"
              title={isId ? 'Unggah Cover Album' : 'Upload Album Cover'}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className={FORM_LABEL_CLS}>{isId ? 'Waktu Berjalan' : 'Elapsed Time'}</label>
              <input
                type="text"
                value={data.musicCurrentTime || ''}
                onChange={(e) => updateField('musicCurrentTime', e.target.value)}
                placeholder="1:52"
                className={`${FORM_INPUT_CLS} font-mono`}
              />
            </div>

            <div>
              <label className={FORM_LABEL_CLS}>{isId ? 'Sisa Waktu' : 'Remaining Time'}</label>
              <input
                type="text"
                value={data.musicRemainingTime || ''}
                onChange={(e) => updateField('musicRemainingTime', e.target.value)}
                placeholder="-2:28"
                className={`${FORM_INPUT_CLS} font-mono`}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                {isId ? 'Progres Lagu' : 'Playback Progress'}
              </label>
              <span className="text-xs font-bold text-purple-600 dark:text-purple-400 tabular-nums">
                {data.musicProgressPercent ?? 43}%
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={data.musicProgressPercent ?? 43}
              onChange={(e) => updateField('musicProgressPercent', parseInt(e.target.value, 10))}
              className="w-full accent-purple-600 cursor-pointer"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
            <div>
              <label className={FORM_LABEL_CLS}>{isId ? 'Status Pemutaran' : 'Playback State'}</label>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => updateField('musicIsPlaying', true)}
                  className={`py-1.5 px-2.5 rounded-lg border text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    data.musicIsPlaying !== false
                      ? 'bg-purple-600 text-white border-purple-600'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <Pause className="w-3.5 h-3.5" />
                  <span>{isId ? 'Diputar' : 'Playing'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => updateField('musicIsPlaying', false)}
                  className={`py-1.5 px-2.5 rounded-lg border text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    data.musicIsPlaying === false
                      ? 'bg-purple-600 text-white border-purple-600'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>{isId ? 'Dijeda' : 'Paused'}</span>
                </button>
              </div>
            </div>

            <div>
              <label className={FORM_LABEL_CLS}>{isId ? 'Tema Kartu Musik' : 'Music Card Theme'}</label>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => updateField('musicCardTheme', 'light')}
                  className={`py-1.5 px-2.5 rounded-lg border text-xs font-bold flex items-center justify-center gap-1 transition-all cursor-pointer ${
                    (data.musicCardTheme || 'light') === 'light'
                      ? 'bg-purple-600 text-white border-purple-600'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <Sun className="w-3.5 h-3.5" />
                  <span>{isId ? 'Kaca Terang' : 'Light Glass'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => updateField('musicCardTheme', 'dark')}
                  className={`py-1.5 px-2.5 rounded-lg border text-xs font-bold flex items-center justify-center gap-1 transition-all cursor-pointer ${
                    data.musicCardTheme === 'dark'
                      ? 'bg-purple-600 text-white border-purple-600'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <Moon className="w-3.5 h-3.5" />
                  <span>{isId ? 'Gelap' : 'Dark Island'}</span>
                </button>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
            <div className="flex flex-wrap gap-3">
              <label className={FORM_TOGGLE_CHIP_CLS}>
                <input
                  type="checkbox"
                  checked={data.musicShowWaveform !== false}
                  onChange={(e) => updateField('musicShowWaveform', e.target.checked)}
                  className="rounded text-purple-600 accent-purple-600 w-3.5 h-3.5 cursor-pointer"
                />
                <span>{isId ? 'Tampilkan Audio Waveform' : 'Show Audio Waveform'}</span>
              </label>

              <label className={FORM_TOGGLE_CHIP_CLS}>
                <input
                  type="checkbox"
                  checked={Boolean(data.musicShowBannerBelow)}
                  onChange={(e) => updateField('musicShowBannerBelow', e.target.checked)}
                  className="rounded text-purple-600 accent-purple-600 w-3.5 h-3.5 cursor-pointer"
                />
                <span>{isId ? 'Tampilkan Banner Pesan di Bawahnya' : 'Show Message Banner Below'}</span>
              </label>
            </div>

            {data.musicShowWaveform !== false && (
              <div className={`${FORM_SUBBOX_CLS} flex flex-wrap items-center justify-between gap-2`}>
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {isId ? 'Warna Waveform' : 'Waveform Color'}
                </span>
                <div className="flex items-center gap-1.5">
                  {['#D6A84A', '#1DB954', '#FFFFFF', '#A855F7', '#F43F5E'].map((hex) => {
                    const isPicked = (data.musicWaveformColor || '#D6A84A').toUpperCase() === hex;
                    return (
                      <button
                        key={hex}
                        type="button"
                        onClick={() => updateField('musicWaveformColor', hex)}
                        className={`w-6 h-6 rounded-full border transition-transform cursor-pointer ${
                          isPicked ? 'ring-2 ring-purple-500 scale-110 border-white' : 'border-slate-300 dark:border-slate-600'
                        }`}
                        style={{ backgroundColor: hex }}
                        title={hex}
                      />
                    );
                  })}
                  <input
                    type="color"
                    value={data.musicWaveformColor || '#D6A84A'}
                    onChange={(e) => updateField('musicWaveformColor', e.target.value)}
                    className="w-7 h-7 rounded border border-slate-300 dark:border-slate-600 cursor-pointer p-0 bg-transparent ml-1"
                    title={isId ? 'Pilih warna kustom' : 'Pick custom color'}
                  />
                </div>
              </div>
            )}
          </div>
        </FormSectionCard>
      )}

      {(!isMusicMode || Boolean(data.musicShowBannerBelow)) && (
        <>
          <FormSectionCard
            title={isId ? 'Platform Aplikasi' : 'App Platform'}
            icon={<Bell className="w-3.5 h-3.5" />}
          >
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {PLATFORM_OPTIONS.map((plat) => {
                const isSelected = data.platform === plat.id;
                return (
                  <button
                    key={plat.id}
                    type="button"
                    onClick={() => onPlatformSelect(plat.id)}
                    className={`py-2 px-2.5 rounded-lg border text-xs font-bold transition-all flex items-center justify-center cursor-pointer truncate ${
                      isSelected
                        ? 'bg-purple-600 text-white border-purple-600'
                        : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    <span className="truncate">{plat.name}</span>
                  </button>
                );
              })}
            </div>

            <div className="pt-2.5 border-t border-slate-100 dark:border-slate-800 space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-100 block">
                    {isId ? 'Tulisan Nama Aplikasi di Banner' : 'App Platform Label on Banner'}
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">
                    {isId
                      ? 'Pilih tampilkan tulisan aplikasi atau tanpa tulisan'
                      : 'Choose whether to show app label text or hide it'}
                  </span>
                </div>

                <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-0.5 rounded-lg border border-slate-200 dark:border-slate-700 self-start sm:self-auto shrink-0">
                  <button
                    type="button"
                    onClick={() => updateField('showAppName', true)}
                    className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                      data.showAppName !== false
                        ? 'bg-purple-600 text-white font-bold'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {isId ? 'Pakai Tulisan' : 'Show Text'}
                  </button>
                  <button
                    type="button"
                    onClick={() => updateField('showAppName', false)}
                    className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                      data.showAppName === false
                        ? 'bg-purple-600 text-white font-bold'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {isId ? 'Tanpa Tulisan' : 'No Text'}
                  </button>
                </div>
              </div>

              {data.showAppName !== false && (
                <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                  {[
                    { label: 'WhatsApp', value: 'WHATSAPP' },
                    { label: 'Instagram', value: 'INSTAGRAM' },
                    { label: 'TikTok', value: 'TIKTOK' },
                    { label: 'Twitter', value: 'TWITTER' },
                    { label: 'X', value: 'X' },
                    { label: 'LINE', value: 'LINE' },
                  ].map((opt) => {
                    const currentLabel = (
                      data.appName ||
                      PLATFORM_OPTIONS.find((p) => p.id === data.platform)?.appName ||
                      'WHATSAPP'
                    ).toUpperCase();
                    const isLabelActive = currentLabel === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => updateField('appName', opt.value)}
                        className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold transition-all cursor-pointer ${
                          isLabelActive
                            ? 'bg-purple-600 text-white border-purple-600'
                            : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {data.platform !== 'whatsapp' && data.platform !== 'line' && (
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center space-x-1.5 mb-2">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                    {isId ? 'Pancingan Teks Notifikasi (Bebas Diedit)' : 'Quick Message Suggestions'}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {data.platform === 'instagram' && (
                    <>
                      <button type="button" onClick={() => onApplyTemplate('ig-follow')} className="px-2.5 py-1 text-[11px] font-medium bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 rounded-lg hover:bg-purple-100 cursor-pointer">
                        {isId ? '+ mulai mengikuti Anda' : '+ started following you'}
                      </button>
                      <button type="button" onClick={() => onApplyTemplate('ig-like')} className="px-2.5 py-1 text-[11px] font-medium bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 rounded-lg hover:bg-purple-100 cursor-pointer">
                        {isId ? '+ menyukai postingan Anda' : '+ liked your post'}
                      </button>
                      <button type="button" onClick={() => onApplyTemplate('ig-comment')} className="px-2.5 py-1 text-[11px] font-medium bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 rounded-lg hover:bg-purple-100 cursor-pointer">
                        {isId ? '+ berkomentar' : '+ commented'}
                      </button>
                      <button type="button" onClick={() => onApplyTemplate('ig-mention')} className="px-2.5 py-1 text-[11px] font-medium bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 rounded-lg hover:bg-purple-100 cursor-pointer">
                        {isId ? '+ menyebut Anda' : '+ mentioned you'}
                      </button>
                      <button type="button" onClick={() => onApplyTemplate('ig-dm')} className="px-2.5 py-1 text-[11px] font-medium bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 rounded-lg hover:bg-purple-100 cursor-pointer">
                        {isId ? '+ mengirim pesan' : '+ sent a message'}
                      </button>
                    </>
                  )}

                  {data.platform === 'tiktok' && (
                    <>
                      <button type="button" onClick={() => onApplyTemplate('tt-follow')} className="px-2.5 py-1 text-[11px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700 rounded-lg hover:bg-slate-200 cursor-pointer">
                        {isId ? '+ mulai mengikuti Anda' : '+ started following you'}
                      </button>
                      <button type="button" onClick={() => onApplyTemplate('tt-like')} className="px-2.5 py-1 text-[11px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700 rounded-lg hover:bg-slate-200 cursor-pointer">
                        {isId ? '+ menyukai video Anda' : '+ liked your video'}
                      </button>
                      <button type="button" onClick={() => onApplyTemplate('tt-comment')} className="px-2.5 py-1 text-[11px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700 rounded-lg hover:bg-slate-200 cursor-pointer">
                        {isId ? '+ mengomentari video' : '+ commented on video'}
                      </button>
                      <button type="button" onClick={() => onApplyTemplate('tt-dm')} className="px-2.5 py-1 text-[11px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700 rounded-lg hover:bg-slate-200 cursor-pointer">
                        {isId ? '+ mengirim Anda pesan' : '+ sent you a message'}
                      </button>
                    </>
                  )}

                  {data.platform === 'x' && (
                    <>
                      <button type="button" onClick={() => onApplyTemplate('x-reply')} className="px-2.5 py-1 text-[11px] font-medium bg-sky-50 dark:bg-sky-950/40 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-800 rounded-lg hover:bg-sky-100 cursor-pointer">
                        {isId ? '+ membalas postingan Anda' : '+ replied on your post'}
                      </button>
                      <button type="button" onClick={() => onApplyTemplate('x-like')} className="px-2.5 py-1 text-[11px] font-medium bg-sky-50 dark:bg-sky-950/40 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-800 rounded-lg hover:bg-sky-100 cursor-pointer">
                        {isId ? '+ menyukai postingan Anda' : '+ liked your post'}
                      </button>
                      <button type="button" onClick={() => onApplyTemplate('x-repost')} className="px-2.5 py-1 text-[11px] font-medium bg-sky-50 dark:bg-sky-950/40 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-800 rounded-lg hover:bg-sky-100 cursor-pointer">
                        {isId ? '+ Memposting ulang' : '+ Reposted your post'}
                      </button>
                      <button type="button" onClick={() => onApplyTemplate('x-dm')} className="px-2.5 py-1 text-[11px] font-medium bg-sky-50 dark:bg-sky-950/40 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-800 rounded-lg hover:bg-sky-100 cursor-pointer">
                        {isId ? '+ mengirim Direct Message' : '+ sent you a Direct Message'}
                      </button>
                    </>
                  )}
                </div>
              </div>
            )}
          </FormSectionCard>

          <FormSectionCard
            title={isId ? 'Detail Pesan Notifikasi' : 'Notification Content'}
            icon={<Sliders className="w-3.5 h-3.5" />}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className={FORM_LABEL_CLS}>
                  {isId ? 'Nama Pengirim / Akun' : 'Sender Name / Account'}
                </label>
                <input
                  type="text"
                  value={data.senderName || ''}
                  onChange={(e) => updateField('senderName', e.target.value)}
                  placeholder="username"
                  className={FORM_INPUT_CLS}
                />
              </div>

              <div>
                <label className={FORM_LABEL_CLS}>{isId ? 'Waktu / Timestamp' : 'Timestamp'}</label>
                <input
                  type="text"
                  value={data.timestamp || ''}
                  onChange={(e) => updateField('timestamp', e.target.value)}
                  placeholder={isId ? 'sekarang, 2 mnt lalu, 10:45' : 'now, 2m ago, 10:45'}
                  className={FORM_INPUT_CLS}
                />
              </div>
            </div>

            <div>
              <label className={FORM_LABEL_CLS}>{isId ? 'Isi Pesan Notifikasi' : 'Message Text'}</label>
              <textarea
                rows={2}
                value={data.messageText || ''}
                onChange={(e) => updateField('messageText', e.target.value)}
                placeholder={isId ? 'Halo' : 'Hello'}
                className={FORM_TEXTAREA_CLS}
              />
            </div>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <label className="text-xs text-slate-800 dark:text-slate-100 font-bold block">
                    {isId ? 'Ikon Notifikasi / Foto Profil' : 'Notification Icon / Avatar'}
                  </label>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">
                    {isId
                      ? 'Bisa pakai foto profil atau cukup ikon sosial media saja'
                      : 'Use custom profile photo or social media icon only'}
                  </span>
                </div>

                <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-0.5 rounded-lg border border-slate-200 dark:border-slate-700 self-start sm:self-auto shrink-0">
                  <button
                    type="button"
                    onClick={() => updateField('avatarMode', 'photo')}
                    className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                      (data.avatarMode || (data.avatarUrl ? 'photo' : 'app-icon')) === 'photo'
                        ? 'bg-purple-600 text-white font-bold'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <ImageIcon className="w-3.5 h-3.5" />
                    <span>{isId ? 'Foto Profil' : 'Profile Photo'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const defaultIcon = data.iconPlatform || data.platform || 'whatsapp';
                      onChange({
                        ...data,
                        avatarMode: 'app-icon',
                        iconPlatform: defaultIcon,
                      });
                    }}
                    className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                      (data.avatarMode || (data.avatarUrl ? 'photo' : 'app-icon')) === 'app-icon'
                        ? 'bg-purple-600 text-white font-bold'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{isId ? 'Ikon Sosmed' : 'Social Icon'}</span>
                  </button>
                </div>
              </div>

              {(data.avatarMode || (data.avatarUrl ? 'photo' : 'app-icon')) === 'app-icon' ? (
                <div className={FORM_SUBBOX_CLS}>
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-200">
                    <span>
                      {isId ? 'Pilih Ikon Sosial Media (Tanpa Foto):' : 'Select Social Media Icon:'}
                    </span>
                    <span className="text-[10px] text-purple-700 dark:text-purple-300 font-bold bg-purple-100/70 dark:bg-purple-950/60 px-2 py-0.5 rounded-full border border-purple-200 dark:border-purple-800">
                      {isId ? 'Ikon Saja' : 'Icon Only'}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                    {PLATFORM_OPTIONS.map((item) => {
                      const activeIcon = data.iconPlatform || data.platform || 'whatsapp';
                      const isSelected = activeIcon === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => updateField('iconPlatform', item.id)}
                          className={`p-2 rounded-xl border text-[11px] font-bold transition-all cursor-pointer ${
                            isSelected
                              ? 'border-purple-600 bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 ring-1 ring-purple-500/40'
                              : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-50'
                          }`}
                        >
                          {item.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <ImageUploader
                  value={data.avatarUrl || ''}
                  onChange={(url) => updateField('avatarUrl', url)}
                  title={isId ? 'Unggah Foto Profil' : 'Upload Avatar'}
                />
              )}
            </div>
          </FormSectionCard>
        </>
      )}
    </div>
  );
};
