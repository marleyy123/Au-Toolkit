import React from 'react';
import { MessageSquare, Plus, ThumbsUp, Video } from 'lucide-react';
import { YouTubeWatchData, YouTubeWatchRecommendation } from '../../../types';
import { ImageUploader } from '../../../components/FormControls';
import {
  FormCollapseAllButton,
  FormListItemCard,
  FormSectionCard,
  FORM_INPUT_CLS,
  FORM_LABEL_CLS,
  FORM_TEXTAREA_CLS,
} from '../../../components/FormSectionUI';

interface YouTubeWatchEngagementTabProps {
  data: YouTubeWatchData;
  isId: boolean;
  recommendations: YouTubeWatchRecommendation[];
  collapsedRecs: Record<string, boolean>;
  setCollapsedRecs: React.Dispatch<React.SetStateAction<Record<string, boolean>>>;
  allCollapsed: boolean;
  toggleAllCollapse: () => void;
  updateField: <K extends keyof YouTubeWatchData>(key: K, value: YouTubeWatchData[K]) => void;
  onChange: (updated: YouTubeWatchData) => void;
  onAddRecommendation: () => void;
  onUpdateRecommendation: (index: number, field: keyof YouTubeWatchRecommendation, val: string) => void;
  onDeleteRecommendation: (index: number) => void;
  onMoveRecommendation: (index: number, direction: 'up' | 'down') => void;
}

export const YouTubeWatchEngagementTab: React.FC<YouTubeWatchEngagementTabProps> = ({
  data,
  isId,
  recommendations,
  collapsedRecs,
  setCollapsedRecs,
  allCollapsed,
  toggleAllCollapse,
  updateField,
  onChange,
  onAddRecommendation,
  onUpdateRecommendation,
  onDeleteRecommendation,
  onMoveRecommendation,
}) => (
  <div className="space-y-4">
    <FormSectionCard
      title={isId ? 'Tombol Aksi (Like, Dislike, Share, Remix)' : 'Action Buttons'}
      icon={<ThumbsUp className="w-3.5 h-3.5" />}
    >
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <div>
          <label className={FORM_LABEL_CLS}>
            {isId ? 'Jumlah Like' : 'Likes Count'}
          </label>
          <input
            type="text"
            value={data.likesCount || ''}
            onChange={(e) => updateField('likesCount', e.target.value)}
            placeholder={isId ? 'Contoh: 24 rb' : 'e.g. 24K'}
            className={`${FORM_INPUT_CLS} font-semibold`}
          />
        </div>

        <div>
          <label className={FORM_LABEL_CLS}>
            {isId ? 'Status Like / Dislike' : 'Like / Dislike State'}
          </label>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() =>
                onChange({
                  ...data,
                  isLiked: !data.isLiked,
                  isDisliked: !data.isLiked ? false : data.isDisliked,
                })
              }
              className={`flex-1 py-1.5 rounded-lg text-xs font-bold border cursor-pointer transition-colors ${
                data.isLiked
                  ? 'bg-purple-600 text-white border-purple-600'
                  : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              <span>{isId ? 'Suka' : 'Liked'}</span>
            </button>
            <button
              type="button"
              onClick={() =>
                onChange({
                  ...data,
                  isDisliked: !data.isDisliked,
                  isLiked: !data.isDisliked ? false : data.isLiked,
                })
              }
              className={`flex-1 py-1.5 rounded-lg text-xs font-bold border cursor-pointer transition-colors ${
                data.isDisliked
                  ? 'bg-purple-600 text-white border-purple-600'
                  : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              <span>{isId ? 'Tidak Suka' : 'Disliked'}</span>
            </button>
          </div>
        </div>

        <div>
          <label className={FORM_LABEL_CLS}>
            {isId ? 'Teks Share / Remix' : 'Share / Remix Labels'}
          </label>
          <div className="flex gap-1.5">
            <input
              type="text"
              value={data.shareLabel || ''}
              onChange={(e) => updateField('shareLabel', e.target.value)}
              placeholder={isId ? 'Bagikan' : 'Share'}
              className={`${FORM_INPUT_CLS} w-1/2`}
            />
            <input
              type="text"
              value={data.remixLabel || ''}
              onChange={(e) => updateField('remixLabel', e.target.value)}
              placeholder="Remix"
              className={`${FORM_INPUT_CLS} w-1/2`}
            />
          </div>
        </div>
      </div>
    </FormSectionCard>

    <FormSectionCard
      title={isId ? 'Preview Komentar' : 'Comment Preview'}
      icon={<MessageSquare className="w-3.5 h-3.5" />}
    >
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <div>
          <label className={FORM_LABEL_CLS}>
            {isId ? 'Judul Komentar' : 'Comments Label'}
          </label>
          <input
            type="text"
            value={data.commentsHeading || ''}
            onChange={(e) => updateField('commentsHeading', e.target.value)}
            placeholder={isId ? 'Komentar' : 'Comments'}
            className={`${FORM_INPUT_CLS} font-semibold`}
          />
        </div>

        <div>
          <label className={FORM_LABEL_CLS}>
            {isId ? 'Jumlah Komentar' : 'Comment Count'}
          </label>
          <input
            type="text"
            value={data.commentCount || ''}
            onChange={(e) => updateField('commentCount', e.target.value)}
            placeholder="165"
            className={`${FORM_INPUT_CLS} font-semibold`}
          />
        </div>

        <div>
          <label className={FORM_LABEL_CLS}>
            {isId ? 'Nama Komentator' : 'Commenter Name'}
          </label>
          <input
            type="text"
            value={data.commenterName || ''}
            onChange={(e) => updateField('commenterName', e.target.value)}
            placeholder="@username"
            className={FORM_INPUT_CLS}
          />
        </div>
      </div>

      <div>
        <label className={FORM_LABEL_CLS}>
          {isId ? 'Isi Komentar Singkat' : 'Comment Preview Text'}
        </label>
        <textarea
          rows={2}
          value={data.commentText || ''}
          onChange={(e) => updateField('commentText', e.target.value)}
          placeholder={isId ? 'Tulis pratinjau komentar...' : 'Write comment preview...'}
          className={FORM_TEXTAREA_CLS}
        />
      </div>

      <ImageUploader
        label={isId ? 'Foto Profil Komentator' : 'Commenter Avatar'}
        value={data.commenterAvatar || ''}
        onChange={(url) => updateField('commenterAvatar', url)}
        onClear={() => updateField('commenterAvatar', '')}
        aspectRatio="1:1"
      />

      <div className="flex items-center justify-between pt-1">
        <span className="text-xs text-slate-700 dark:text-slate-300 font-semibold">
          {isId ? 'Titik Carousel Komentar' : 'Comment Carousel Dot'}
        </span>
        <div className="flex items-center gap-1.5">
          {[0, 1, 2].map((idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => updateField('commentCarouselIndex', idx)}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold border cursor-pointer transition-colors tabular-nums ${
                ((data.commentCarouselIndex ?? 0) % 3) === idx
                  ? 'bg-purple-600 text-white border-purple-600'
                  : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              {idx + 1}
            </button>
          ))}
        </div>
      </div>
    </FormSectionCard>

    <FormSectionCard
      title={isId ? `Rekomendasi Video (${recommendations.length})` : `YouTube Recommendations (${recommendations.length})`}
      icon={<Video className="w-3.5 h-3.5" />}
      rightSlot={
        <div className="flex items-center gap-1.5">
          {recommendations.length > 0 && (
            <FormCollapseAllButton
              allCollapsed={allCollapsed}
              onToggle={toggleAllCollapse}
              isId={isId}
            />
          )}
          <button
            type="button"
            onClick={onAddRecommendation}
            className="text-xs font-bold text-white bg-purple-600 hover:bg-purple-700 px-2.5 py-1 rounded-lg flex items-center space-x-1 cursor-pointer transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{isId ? 'Tambah' : 'Add'}</span>
          </button>
        </div>
      }
    >
      {recommendations.length === 0 ? (
        <div className="text-center py-5 border border-dashed border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800/40 text-xs text-slate-500 dark:text-slate-400">
          {isId
            ? 'Belum ada rekomendasi custom. Preview menampilkan placeholder rekomendasi YouTube secara otomatis.'
            : 'No custom recommendations yet. Preview shows YouTube recommendation placeholders automatically.'}
        </div>
      ) : (
        <div className="space-y-2.5">
          {recommendations.map((rec, idx) => {
            const recKey = rec.id || String(idx);
            const isCollapsed = Boolean(collapsedRecs[recKey]);
            const summaryTitle = rec.title?.trim() || (isId ? 'Rekomendasi Video' : 'Recommended Video');

            return (
              <FormListItemCard
                key={recKey}
                index={idx}
                total={recommendations.length}
                isCollapsed={isCollapsed}
                onToggleCollapse={() =>
                  setCollapsedRecs((prev) => ({ ...prev, [recKey]: !prev[recKey] }))
                }
                collapsedSummary={summaryTitle}
                headerLeft={
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-200 truncate max-w-[160px]">
                    {summaryTitle}
                  </span>
                }
                onMoveUp={() => onMoveRecommendation(idx, 'up')}
                onMoveDown={() => onMoveRecommendation(idx, 'down')}
                onDelete={() => onDeleteRecommendation(idx)}
              >
                <ImageUploader
                  label={isId ? 'Thumbnail Video (16:9)' : 'Video Thumbnail (16:9)'}
                  value={rec.thumbnailUrl || ''}
                  onChange={(url) => onUpdateRecommendation(idx, 'thumbnailUrl', url)}
                  onClear={() => onUpdateRecommendation(idx, 'thumbnailUrl', '')}
                  aspectRatio="16:9"
                />

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <div className="sm:col-span-2">
                    <label className={FORM_LABEL_CLS}>
                      {isId ? 'Judul Video' : 'Video Title'}
                    </label>
                    <input
                      type="text"
                      value={rec.title || ''}
                      onChange={(e) => onUpdateRecommendation(idx, 'title', e.target.value)}
                      placeholder={isId ? 'Judul video rekomendasi...' : 'Recommended video title...'}
                      className={`${FORM_INPUT_CLS} font-semibold`}
                    />
                  </div>
                  <div>
                    <label className={FORM_LABEL_CLS}>
                      {isId ? 'Durasi' : 'Duration'}
                    </label>
                    <input
                      type="text"
                      value={rec.duration || ''}
                      onChange={(e) => onUpdateRecommendation(idx, 'duration', e.target.value)}
                      placeholder="12:34"
                      className={`${FORM_INPUT_CLS} font-mono font-bold tabular-nums`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <div>
                    <label className={FORM_LABEL_CLS}>
                      {isId ? 'Nama Channel' : 'Channel Name'}
                    </label>
                    <input
                      type="text"
                      value={rec.channelName || ''}
                      onChange={(e) => onUpdateRecommendation(idx, 'channelName', e.target.value)}
                      placeholder={isId ? 'Nama Channel' : 'Channel Name'}
                      className={FORM_INPUT_CLS}
                    />
                  </div>
                  <div>
                    <label className={FORM_LABEL_CLS}>{isId ? 'Tayangan' : 'Views'}</label>
                    <input
                      type="text"
                      value={rec.views || ''}
                      onChange={(e) => onUpdateRecommendation(idx, 'views', e.target.value)}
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
                      value={rec.uploadTime || ''}
                      onChange={(e) => onUpdateRecommendation(idx, 'uploadTime', e.target.value)}
                      placeholder={isId ? 'Contoh: 3 hari lalu' : 'e.g. 3 days ago'}
                      className={FORM_INPUT_CLS}
                    />
                  </div>
                </div>

                <ImageUploader
                  label={isId ? 'Foto Profil Channel (Opsional)' : 'Channel Avatar (Optional)'}
                  value={rec.channelAvatar || ''}
                  onChange={(url) => onUpdateRecommendation(idx, 'channelAvatar', url)}
                  onClear={() => onUpdateRecommendation(idx, 'channelAvatar', '')}
                  aspectRatio="1:1"
                />
              </FormListItemCard>
            );
          })}
        </div>
      )}
    </FormSectionCard>
  </div>
);

