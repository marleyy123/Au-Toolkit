import React from 'react';
import { Eye, Play, User, Video } from 'lucide-react';
import { YouTubeWatchData } from '../../../types';
import { ImageUploader } from '../../../components/FormControls';
import { FormSectionCard, FORM_INPUT_CLS, FORM_LABEL_CLS, FORM_TEXTAREA_CLS } from '../../../components/FormSectionUI';

interface YouTubeWatchVideoTabProps {
  data: YouTubeWatchData;
  isId: boolean;
  updateField: <K extends keyof YouTubeWatchData>(key: K, value: YouTubeWatchData[K]) => void;
}

export const YouTubeWatchVideoTab: React.FC<YouTubeWatchVideoTabProps> = ({
  data,
  isId,
  updateField,
}) => (
  <div className="space-y-4">
    <FormSectionCard
      title={isId ? 'Pemutar Video' : 'Video Player'}
      icon={<Video className="w-3.5 h-3.5" />}
    >
      <ImageUploader
        label={isId ? 'Thumbnail / Frame Video' : 'Video Thumbnail / Frame'}
        value={data.thumbnailUrl || ''}
        onChange={(url) => updateField('thumbnailUrl', url)}
        onClear={() => updateField('thumbnailUrl', '')}
        aspectRatio="16:9"
      />

      <div className="grid grid-cols-2 gap-2.5">
        <div>
          <label className={FORM_LABEL_CLS}>
            {isId ? 'Timestamp Berjalan' : 'Current Timestamp'}
          </label>
          <input
            type="text"
            value={data.currentTime || ''}
            onChange={(e) => updateField('currentTime', e.target.value)}
            placeholder="0:00"
            className={`${FORM_INPUT_CLS} font-mono font-bold tabular-nums`}
          />
        </div>

        <div>
          <label className={FORM_LABEL_CLS}>
            {isId ? 'Total Durasi' : 'Total Duration'}
          </label>
          <input
            type="text"
            value={data.duration || ''}
            onChange={(e) => updateField('duration', e.target.value)}
            placeholder={isId ? 'Contoh: 5:20' : 'e.g. 5:20'}
            className={`${FORM_INPUT_CLS} font-mono font-bold tabular-nums`}
          />
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between text-xs font-semibold mb-1">
          <span className="text-slate-700 dark:text-slate-300">
            {isId ? 'Progress Bar Video' : 'Video Progress Bar'}
          </span>
          <span className="font-mono text-purple-600 dark:text-purple-400 tabular-nums">
            {data.progressPercent ?? 0}%
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={data.progressPercent ?? 0}
          onChange={(e) => updateField('progressPercent', Number(e.target.value))}
          className="w-full accent-purple-600 cursor-pointer"
        />
        <p className="text-[10.5px] text-slate-400 dark:text-slate-500 mt-0.5">
          {isId
            ? 'Kamu juga bisa klik atau geser progress bar langsung di Live Preview.'
            : 'You can also click or drag the progress bar directly in Live Preview.'}
        </p>
      </div>

      <div className="flex flex-wrap gap-2 pt-1">
        <button
          type="button"
          onClick={() => updateField('showPlayerControls', !(data.showPlayerControls ?? false))}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer transition-colors ${
            data.showPlayerControls
              ? 'bg-purple-600 text-white border-purple-600'
              : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
          }`}
        >
          {data.showPlayerControls
            ? isId ? 'Overlay Kontrol: Aktif' : 'Player Controls: On'
            : isId ? 'Overlay Kontrol: Mati' : 'Player Controls: Off'}
        </button>

        {data.showPlayerControls && (
          <>
            <button
              type="button"
              onClick={() => updateField('isPlaying', !(data.isPlaying ?? false))}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 border cursor-pointer transition-colors ${
                data.isPlaying
                  ? 'bg-purple-600 text-white border-purple-600'
                  : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              <Play className="w-3 h-3" />
              <span>{data.isPlaying ? (isId ? 'Ikon Pause' : 'Pause Icon') : (isId ? 'Ikon Play' : 'Play Icon')}</span>
            </button>

            <button
              type="button"
              onClick={() => updateField('isCaptionsOn', !data.isCaptionsOn)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer transition-colors ${
                data.isCaptionsOn
                  ? 'bg-purple-600 text-white border-purple-600'
                  : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              CC {data.isCaptionsOn ? 'ON' : 'OFF'}
            </button>

            <button
              type="button"
              onClick={() => updateField('autoplayEnabled', !(data.autoplayEnabled ?? false))}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer transition-colors ${
                data.autoplayEnabled
                  ? 'bg-purple-600 text-white border-purple-600'
                  : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              Autoplay {data.autoplayEnabled ? 'ON' : 'OFF'}
            </button>
          </>
        )}
      </div>
    </FormSectionCard>

    <FormSectionCard
      title={isId ? 'Informasi Video & Channel' : 'Video Info & Channel'}
      icon={<User className="w-3.5 h-3.5" />}
    >
      <div>
        <label className={FORM_LABEL_CLS}>
          {isId ? 'Judul Video' : 'Video Title'}
        </label>
        <textarea
          rows={2}
          value={data.videoTitle || ''}
          onChange={(e) => updateField('videoTitle', e.target.value)}
          placeholder={isId ? 'Masukkan judul video...' : 'Enter video title...'}
          className={`${FORM_TEXTAREA_CLS} font-semibold`}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className={FORM_LABEL_CLS}>
            {isId ? 'Username Channel (@Username)' : 'Channel Handle (@Username)'}
          </label>
          <input
            type="text"
            value={data.channelHandle || ''}
            onChange={(e) => updateField('channelHandle', e.target.value)}
            placeholder="@username"
            className={`${FORM_INPUT_CLS} font-semibold`}
          />
        </div>

        <div>
          <label className={FORM_LABEL_CLS}>
            {isId ? 'Jumlah Subscribers' : 'Subscribers'}
          </label>
          <input
            type="text"
            value={data.subscriberCount || ''}
            onChange={(e) => updateField('subscriberCount', e.target.value)}
            placeholder={isId ? 'Contoh: 1,2 jt' : 'e.g. 1.2M'}
            className={FORM_INPUT_CLS}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        <div>
          <label className={`${FORM_LABEL_CLS} flex items-center gap-1`}>
            <Eye className="w-3 h-3 text-slate-400" />
            <span>{isId ? 'Jumlah Views' : 'Views'}</span>
          </label>
          <input
            type="text"
            value={data.viewsCount || ''}
            onChange={(e) => updateField('viewsCount', e.target.value)}
            placeholder={isId ? 'Contoh: 120 rb x ditonton' : 'e.g. 120K views'}
            className={FORM_INPUT_CLS}
          />
        </div>

        <div>
          <label className={FORM_LABEL_CLS}>
            {isId ? 'Waktu Upload' : 'Upload Time'}
          </label>
          <input
            type="text"
            value={data.uploadTime || ''}
            onChange={(e) => updateField('uploadTime', e.target.value)}
            placeholder={isId ? 'Contoh: 2 hari lalu' : 'e.g. 2 days ago'}
            className={FORM_INPUT_CLS}
          />
        </div>

        <div className="col-span-2 sm:col-span-1">
          <label className={FORM_LABEL_CLS}>
            {isId ? 'Status Subscribe' : 'Subscribe Status'}
          </label>
          <button
            type="button"
            onClick={() => updateField('isSubscribed', !data.isSubscribed)}
            className={`w-full py-1.5 px-3 rounded-lg text-xs font-bold border cursor-pointer transition-colors ${
              data.isSubscribed
                ? 'bg-purple-600 text-white border-purple-600'
                : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
          >
            {data.isSubscribed ? (isId ? 'Disubscribe' : 'Subscribed') : 'Subscribe'}
          </button>
        </div>
      </div>

      <ImageUploader
        label={isId ? 'Foto Profil Channel' : 'Channel Profile Photo'}
        value={data.channelAvatar || ''}
        onChange={(url) => updateField('channelAvatar', url)}
        onClear={() => updateField('channelAvatar', '')}
        aspectRatio="1:1"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div>
          <label className={FORM_LABEL_CLS}>
            {isId ? 'Teks Tombol Selengkapnya' : 'More Button Label'}
          </label>
          <input
            type="text"
            value={data.moreButtonText || ''}
            onChange={(e) => updateField('moreButtonText', e.target.value)}
            placeholder={isId ? 'selengkapnya' : '...more'}
            className={FORM_INPUT_CLS}
          />
        </div>

        <div>
          <label className={FORM_LABEL_CLS}>
            {isId ? 'Deskripsi (tampil saat diklik)' : 'Description (when expanded)'}
          </label>
          <textarea
            rows={2}
            value={data.description || ''}
            onChange={(e) => updateField('description', e.target.value)}
            placeholder={isId ? 'Deskripsi video...' : 'Video description...'}
            className={FORM_TEXTAREA_CLS}
          />
        </div>
      </div>
    </FormSectionCard>
  </div>
);
