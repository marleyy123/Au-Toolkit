import React from 'react';
import { YouTubeChannelData } from '../../../types';
import { ImageUploader } from '../../../components/FormControls';
import { FormSectionCard, FORM_INPUT_CLS, FORM_LABEL_CLS } from '../../../components/FormSectionUI';
import { User } from 'lucide-react';

interface Props {
  data: YouTubeChannelData;
  isId: boolean;
  updateField: <K extends keyof YouTubeChannelData>(key: K, value: YouTubeChannelData[K]) => void;
}

export const ChannelInfoTab: React.FC<Props> = ({ data, isId, updateField }) => (
  <FormSectionCard
    title={isId ? 'Informasi Profil Channel YouTube' : 'YouTube Channel Profile Info'}
    icon={<User className="w-3.5 h-3.5" />}
  >
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <div>
        <label className={FORM_LABEL_CLS}>
          {isId ? 'Nama Channel' : 'Channel Name'}
        </label>
        <input
          type="text"
          value={data.channelName || ''}
          onChange={(e) => updateField('channelName', e.target.value)}
          placeholder={isId ? 'Nama Channel' : 'Channel Name'}
          className={`${FORM_INPUT_CLS} font-bold`}
        />
      </div>

      <div>
        <label className={FORM_LABEL_CLS}>
          {isId ? 'Handle (@username)' : 'Handle (@handle)'}
        </label>
        <input
          type="text"
          value={data.handle || ''}
          onChange={(e) => updateField('handle', e.target.value)}
          placeholder="@username"
          className={FORM_INPUT_CLS}
        />
      </div>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <div>
        <label className={FORM_LABEL_CLS}>
          {isId ? 'Jumlah Subscriber' : 'Subscribers Count'}
        </label>
        <input
          type="text"
          value={data.subscriberCount || ''}
          onChange={(e) => updateField('subscriberCount', e.target.value)}
          placeholder="1.3K subscribers"
          className={FORM_INPUT_CLS}
        />
      </div>

      <div>
        <label className={FORM_LABEL_CLS}>
          {isId ? 'Mode Tampilan' : 'View Mode'}
        </label>
        <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg border border-slate-200 dark:border-slate-700">
          <button
            type="button"
            onClick={() => updateField('viewMode', 'owner')}
            className={`flex-1 py-1 px-2 text-xs font-bold rounded-md transition-colors cursor-pointer truncate ${
              (data.viewMode || 'owner') === 'owner'
                ? 'bg-purple-600 text-white'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            {isId ? 'Pemilik Channel' : 'Channel Owner'}
          </button>
          <button
            type="button"
            onClick={() => updateField('viewMode', 'viewer')}
            className={`flex-1 py-1 px-2 text-xs font-bold rounded-md transition-colors cursor-pointer truncate ${
              data.viewMode === 'viewer'
                ? 'bg-purple-600 text-white'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            {isId ? 'Penonton / Tamu' : 'Viewer / Guest'}
          </button>
        </div>
      </div>
    </div>

    <div>
      <label className={FORM_LABEL_CLS}>
        {isId ? 'Deskripsi / Bio Channel' : 'Channel Bio / Description'}
      </label>
      <input
        type="text"
        value={data.description || ''}
        onChange={(e) => updateField('description', e.target.value)}
        placeholder={isId ? 'Tulis bio channel...' : 'Write channel bio...'}
        className={FORM_INPUT_CLS}
      />
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
      <ImageUploader
        label={isId ? 'Foto Profil Avatar' : 'Avatar Profile Photo'}
        value={data.avatarUrl || ''}
        onChange={(url) => updateField('avatarUrl', url)}
        onClear={() => updateField('avatarUrl', '')}
        aspectRatio="1:1"
      />

      <div className="space-y-2">
        <ImageUploader
          label={isId ? 'Gambar Banner Kustom (Opsional)' : 'Custom Banner Image (Optional)'}
          value={data.bannerUrl || ''}
          onChange={(url) => updateField('bannerUrl', url)}
          onClear={() => updateField('bannerUrl', '')}
          aspectRatio="16:9"
        />
        <div>
          <label className={FORM_LABEL_CLS}>
            {isId ? 'Teks Banner Kaligrafi (Jika tanpa foto)' : 'Script Banner Text (If no photo)'}
          </label>
          <input
            type="text"
            value={data.bannerTitle || ''}
            onChange={(e) => updateField('bannerTitle', e.target.value)}
            placeholder={isId ? 'Teks banner...' : 'Banner text...'}
            className={`${FORM_INPUT_CLS} font-serif italic`}
          />
        </div>
      </div>
    </div>
  </FormSectionCard>
);
