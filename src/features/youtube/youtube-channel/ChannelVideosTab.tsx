import React from 'react';
import {
  YouTubeChannelData,
  YouTubeVideo,
  YouTubeChannelTab,
  YouTubeVideoFilter,
} from '../../../types';
import { ImageUploader } from '../../../components/FormControls';
import {
  FormSectionCard,
  FormListItemCard,
  FormCollapseAllButton,
  FORM_INPUT_CLS,
  FORM_SELECT_CLS,
  FORM_LABEL_CLS,
} from '../../../components/FormSectionUI';
import { Video, Plus, Sliders, Eye, ThumbsUp, MessageSquare } from 'lucide-react';

interface Props {
  data: YouTubeChannelData;
  isId: boolean;
  collapsedVideos: Record<string, boolean>;
  setCollapsedVideos: React.Dispatch<React.SetStateAction<Record<string, boolean>>>;
  allCollapsed: boolean;
  toggleAllCollapse: () => void;
  updateField: <K extends keyof YouTubeChannelData>(key: K, value: YouTubeChannelData[K]) => void;
  onAddVideo: () => void;
  onUpdateVideo: (index: number, field: keyof YouTubeVideo, val: any) => void;
  onDeleteVideo: (index: number) => void;
  onMoveVideo: (index: number, direction: 'up' | 'down') => void;
}

export const ChannelVideosTab: React.FC<Props> = ({
  data,
  isId,
  collapsedVideos,
  setCollapsedVideos,
  allCollapsed,
  toggleAllCollapse,
  updateField,
  onAddVideo,
  onUpdateVideo,
  onDeleteVideo,
  onMoveVideo,
}) => {
  const videos = data.videos || [];

  return (
    <div className="space-y-4">
      <FormSectionCard
        title={isId ? 'Tab & Filter Video' : 'Tabs & Video Filter'}
        icon={<Sliders className="w-3.5 h-3.5" />}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className={FORM_LABEL_CLS}>
              {isId ? 'Tab Aktif' : 'Active Tab'}
            </label>
            <select
              value={data.activeTab || 'videos'}
              onChange={(e) => updateField('activeTab', e.target.value as YouTubeChannelTab)}
              className={FORM_SELECT_CLS}
            >
              <option value="home">{isId ? 'Beranda' : 'Home'}</option>
              <option value="videos">{isId ? 'Video' : 'Videos'}</option>
              <option value="shorts">Shorts</option>
            </select>
          </div>

          <div>
            <label className={FORM_LABEL_CLS}>
              {isId ? 'Filter Aktif' : 'Active Filter'}
            </label>
            <select
              value={data.activeFilter || 'latest'}
              onChange={(e) => updateField('activeFilter', e.target.value as YouTubeVideoFilter)}
              className={FORM_SELECT_CLS}
            >
              <option value="latest">{isId ? 'Terbaru' : 'Latest'}</option>
              <option value="public">{isId ? 'Publik' : 'Public'}</option>
              <option value="private">{isId ? 'Pribadi' : 'Private'}</option>
            </select>
          </div>
        </div>
      </FormSectionCard>

      <FormSectionCard
        title={isId ? `Daftar Video di Channel (${videos.length})` : `Channel Videos List (${videos.length})`}
        icon={<Video className="w-3.5 h-3.5" />}
        rightSlot={
          <div className="flex items-center gap-1.5">
            {videos.length > 0 && (
              <FormCollapseAllButton
                allCollapsed={allCollapsed}
                onToggle={toggleAllCollapse}
                isId={isId}
              />
            )}
            <button
              type="button"
              onClick={onAddVideo}
              className="text-xs font-bold text-white bg-purple-600 hover:bg-purple-700 px-2.5 py-1 rounded-lg flex items-center space-x-1 cursor-pointer transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{isId ? 'Tambah Video' : 'Add Video'}</span>
            </button>
          </div>
        }
      >
        {videos.length === 0 ? (
          <div className="text-center py-6 border border-dashed border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800/40 text-xs text-slate-400">
            {isId ? 'Belum ada video. Klik "Tambah Video" untuk menambahkan.' : 'No videos yet. Click "Add Video" to create one.'}
          </div>
        ) : (
          <div className="space-y-2.5">
            {videos.map((vid, idx) => {
              const vidKey = vid.id || String(idx);
              const isCollapsed = Boolean(collapsedVideos[vidKey]);
              const titleLabel = vid.title?.trim() || `Video #${idx + 1}`;

              return (
                <FormListItemCard
                  key={vidKey}
                  index={idx}
                  total={videos.length}
                  isCollapsed={isCollapsed}
                  onToggleCollapse={() =>
                    setCollapsedVideos((prev) => ({ ...prev, [vidKey]: !prev[vidKey] }))
                  }
                  collapsedSummary={vid.duration ? `${titleLabel} · ${vid.duration}` : titleLabel}
                  headerLeft={
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-200 truncate max-w-[160px]">
                      {titleLabel}
                    </span>
                  }
                  onMoveUp={() => onMoveVideo(idx, 'up')}
                  onMoveDown={() => onMoveVideo(idx, 'down')}
                  onDelete={() => onDeleteVideo(idx)}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <div className="sm:col-span-2">
                      <label className={FORM_LABEL_CLS}>
                        {isId ? 'Judul Video' : 'Video Title'}
                      </label>
                      <input
                        type="text"
                        value={vid.title || ''}
                        onChange={(e) => onUpdateVideo(idx, 'title', e.target.value)}
                        placeholder={isId ? 'Judul video...' : 'Video title...'}
                        className={`${FORM_INPUT_CLS} font-semibold`}
                      />
                    </div>

                    <div>
                      <label className={FORM_LABEL_CLS}>
                        {isId ? 'Durasi (mm:ss)' : 'Duration (mm:ss)'}
                      </label>
                      <input
                        type="text"
                        value={vid.duration || ''}
                        onChange={(e) => onUpdateVideo(idx, 'duration', e.target.value)}
                        placeholder="12:34"
                        className={`${FORM_INPUT_CLS} font-mono font-bold tabular-nums`}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    <div>
                      <label className={`${FORM_LABEL_CLS} flex items-center gap-1`}>
                        <Eye className="w-3 h-3 text-slate-400" />
                        <span>{isId ? 'Tayangan' : 'Views'}</span>
                      </label>
                      <input
                        type="text"
                        value={vid.views || ''}
                        onChange={(e) => onUpdateVideo(idx, 'views', e.target.value)}
                        placeholder="130 views"
                        className={FORM_INPUT_CLS}
                      />
                    </div>

                    <div>
                      <label className={FORM_LABEL_CLS}>
                        {isId ? 'Waktu Upload' : 'Published'}
                      </label>
                      <input
                        type="text"
                        value={vid.publishedTime || ''}
                        onChange={(e) => onUpdateVideo(idx, 'publishedTime', e.target.value)}
                        placeholder="10 days ago"
                        className={FORM_INPUT_CLS}
                      />
                    </div>

                    <div>
                      <label className={`${FORM_LABEL_CLS} flex items-center gap-1`}>
                        <ThumbsUp className="w-3 h-3 text-slate-400" />
                        <span>{isId ? 'Suka' : 'Likes'}</span>
                      </label>
                      <input
                        type="text"
                        value={vid.likes || ''}
                        onChange={(e) => onUpdateVideo(idx, 'likes', e.target.value)}
                        placeholder="13"
                        className={FORM_INPUT_CLS}
                      />
                    </div>

                    <div>
                      <label className={`${FORM_LABEL_CLS} flex items-center gap-1`}>
                        <MessageSquare className="w-3 h-3 text-slate-400" />
                        <span>{isId ? 'Komentar' : 'Comments'}</span>
                      </label>
                      <input
                        type="text"
                        value={vid.comments || ''}
                        onChange={(e) => onUpdateVideo(idx, 'comments', e.target.value)}
                        placeholder="2"
                        className={FORM_INPUT_CLS}
                      />
                    </div>
                  </div>

                  <ImageUploader
                    label={isId ? 'Thumbnail Video (Rasio 16:9)' : 'Video Thumbnail (16:9)'}
                    value={vid.thumbnail || ''}
                    onChange={(url) => onUpdateVideo(idx, 'thumbnail', url)}
                    onClear={() => onUpdateVideo(idx, 'thumbnail', '')}
                    aspectRatio="16:9"
                  />
                </FormListItemCard>
              );
            })}
          </div>
        )}
      </FormSectionCard>
    </div>
  );
};
