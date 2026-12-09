import React from 'react';
import { MessageSquare, Plus, Trash2 } from 'lucide-react';
import { TikTokLiveComment, TikTokLiveData } from '../../../../../types';
import { ImageUploader } from '../../../../../components/FormControls';
import { Select } from '../../../../../components/ui/Select';
import { useLanguage } from '../../../../../context/LanguageContext';

interface Props {
  data: TikTokLiveData;
  activeActivityType: 'comment' | 'join' | 'like' | null;
  setActiveActivityType: (val: 'comment' | 'join' | 'like' | null) => void;
  handleAddComment: (type: 'comment' | 'join' | 'like') => void;
  handleUpdateComment: (id: string, updates: Partial<TikTokLiveComment>) => void;
  handleDeleteComment: (id: string) => void;
}

export const TikTokLiveCommentsTab: React.FC<Props> = ({
  data,
  activeActivityType,
  setActiveActivityType,
  handleAddComment,
  handleUpdateComment,
  handleDeleteComment,
}) => {
  const { language } = useLanguage();
  const isId = language === 'id';

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xs space-y-4">
      <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800 flex-wrap gap-2">
        <div className="flex items-center space-x-2">
          <MessageSquare className="w-4 h-4 text-purple-600 dark:text-purple-400" />
          <h3 className="font-bold text-sm text-slate-900 dark:text-white">
            {isId ? '3. Komentar & Aktivitas LIVE' : '3. LIVE Comments & Activity'}
          </h3>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            type="button"
            onClick={() => {
              setActiveActivityType('comment');
              handleAddComment('comment');
            }}
            className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer flex items-center gap-1 shadow-xs border ${
              activeActivityType === 'comment'
                ? 'bg-purple-600 hover:bg-purple-700 text-white border-purple-600'
                : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-purple-300'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{isId ? 'Komentar' : 'Comment'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveActivityType('join');
              handleAddComment('join');
            }}
            className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer flex items-center gap-1 shadow-xs border ${
              activeActivityType === 'join'
                ? 'bg-purple-600 hover:bg-purple-700 text-white border-purple-600'
                : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-purple-300'
            }`}
          >
            <Plus className="w-3 h-3" />
            <span>Joined</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveActivityType('like');
              handleAddComment('like');
            }}
            className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer flex items-center gap-1 shadow-xs border ${
              activeActivityType === 'like'
                ? 'bg-purple-600 hover:bg-purple-700 text-white border-purple-600'
                : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-purple-300'
            }`}
          >
            <Plus className="w-3 h-3" />
            <span>Liked</span>
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {(!data.comments || data.comments.length === 0) && (
          <div className="text-center py-6 text-slate-400 text-xs italic">
            {isId ? 'Belum ada komentar. Klik tombol di atas untuk menambah komentar atau aktivitas.' : 'No comments added yet. Click buttons above to add.'}
          </div>
        )}

        {data.comments &&
          data.comments.map((item, index) => {
            const itemUserValue = item.username || '';
            const itemContentValue = item.content || '';
            const joinContentValue = item.content || '';
            const likeContentValue = item.content || '';

            return (
              <div
                key={item.id || index}
                className="p-3 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-purple-600 text-white font-bold text-[11px] font-mono flex items-center justify-center shadow-xs shrink-0">
                      #{index + 1}
                    </span>
                    <span className="font-bold text-black dark:text-black">
                      {item.type === 'join'
                        ? `Activity: Joined #${index + 1}`
                        : item.type === 'like'
                        ? `Activity: Liked #${index + 1}`
                        : 'User Comment'}
                    </span>
                  </span>

                  <button
                    type="button"
                    onClick={() => handleDeleteComment(item.id)}
                    className="p-1 text-slate-400 hover:text-rose-500 rounded transition-colors cursor-pointer"
                    title={isId ? 'Hapus' : 'Delete'}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                {item.type === 'comment' ? (
                  <div className="space-y-2">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <div>
                        <label className="text-[11px] font-medium text-slate-600 dark:text-slate-400 block mb-1">
                          Username
                        </label>
                        <input
                          type="text"
                          value={itemUserValue}
                          onChange={(e) => handleUpdateComment(item.id, { username: e.target.value })}
                          placeholder="username"
                          className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs outline-none focus:ring-1 focus:ring-purple-500"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-medium text-slate-600 dark:text-slate-400 block mb-1">
                          {isId ? 'Badge Level & Sub' : 'Level & Sub Badge'}
                        </label>
                        <div className="flex gap-1.5">
                          <input
                            type="text"
                            value={item.levelBadge || ''}
                            onChange={(e) => handleUpdateComment(item.id, { levelBadge: e.target.value })}
                            placeholder="14"
                            title="Level"
                            className="w-16 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1 text-xs outline-none"
                          />
                          <Select
                            value={item.levelColor || 'blue'}
                            onValueChange={(value) => handleUpdateComment(item.id, { levelColor: value as TikTokLiveComment['levelColor'] })}
                            className="flex-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-1.5 py-1 text-xs outline-none"
                          >
                            <option value="blue">Biru</option>
                            <option value="orange">Oranye</option>
                            <option value="purple">Ungu</option>
                          </Select>
                          <input
                            type="text"
                            value={item.subBadge || ''}
                            onChange={(e) => handleUpdateComment(item.id, { subBadge: e.target.value })}
                            placeholder="Sub: 11"
                            title="Sub badge (e.g. 11)"
                            className="w-20 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1 text-xs outline-none"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <div>
                        <label className="text-[11px] font-medium text-slate-600 dark:text-slate-400 block mb-1">
                          {isId ? 'Teks Komentar' : 'Comment Content'}
                        </label>
                        <input
                          type="text"
                          value={itemContentValue}
                          onChange={(e) => handleUpdateComment(item.id, { content: e.target.value })}
                          placeholder="Hello! ✨"
                          className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs outline-none focus:ring-1 focus:ring-purple-500"
                        />
                      </div>
                      <div>
                        <ImageUploader
                          label={isId ? 'Foto Profil (Opsional)' : 'Avatar (Optional)'}
                          value={item.avatar || ''}
                          onChange={(img) => handleUpdateComment(item.id, { avatar: img })}
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div>
                      <label className="text-[11px] font-medium text-slate-600 dark:text-slate-400 block mb-1">
                        Username
                      </label>
                      <input
                        type="text"
                        value={itemUserValue}
                        onChange={(e) => handleUpdateComment(item.id, { username: e.target.value })}
                        placeholder="username"
                        className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-medium text-slate-600 dark:text-slate-400 block mb-1">
                        {isId ? 'Teks Aktivitas' : 'Activity Text'}
                      </label>
                      <input
                        type="text"
                        value={item.type === 'join' ? joinContentValue : likeContentValue}
                        onChange={(e) => handleUpdateComment(item.id, { content: e.target.value })}
                        placeholder={item.type === 'join' ? 'joined' : 'liked the LIVE'}
                        className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs outline-none"
                      />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
      </div>
    </div>
  );
};
