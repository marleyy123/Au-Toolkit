import React from 'react';
import { Lock, Minus, Plus, Trash2 } from 'lucide-react';
import { ReplyItem, TwitterPostData } from '../../../../../types';
import { ImageUploader } from '../../../../../components/FormControls';
import { Select } from '../../../../../components/ui/Select';
import { useLanguage } from '../../../../../context/LanguageContext';
import { useTheme } from '../../../../../context/ThemeContext';

interface Props {
  data: TwitterPostData;
  updateField: <K extends keyof TwitterPostData>(key: K, value: TwitterPostData[K]) => void;
  handleAddReply: () => void;
  handleUpdateReply: (index: number, updatedField: Partial<ReplyItem>) => void;
  handleRemoveReply: (index: number) => void;
}

export const TwitterRepliesTab: React.FC<Props> = ({
  data,
  updateField,
  handleAddReply,
  handleUpdateReply,
  handleRemoveReply,
}) => {
  const { isId } = useLanguage();
  const { isDark: isEditorDark } = useTheme();

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3 shadow-xs">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-400">
            {isId ? 'Balasan X (Twitter)' : 'Reply X (Twitter)'}
          </h3>
          <p className="text-[10px] text-slate-400">
            {isId ? 'Tambahkan balasan karakter di bawah tweet utama' : 'Add character replies below the main tweet'}
          </p>
        </div>
        <button
          type="button"
          onClick={handleAddReply}
          className="bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold px-2.5 py-1.5 rounded-lg flex items-center space-x-1 transition-colors shadow-xs"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>{isId ? 'Tambah Balasan' : 'Add Reply'}</span>
        </button>
      </div>

      <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2">
        <h4 className="text-xs font-bold text-slate-700">{isId ? 'Gaya Garis Balasan' : 'Reply Divider Style'}</h4>
        <div className="grid grid-cols-2 gap-2" role="group" aria-label={isId ? 'Gaya garis balasan' : 'Reply divider style'}>
          {[true, false].map((vertical) => (
            <button
              key={String(vertical)}
              type="button"
              aria-pressed={(data.showReplyThreadLine !== false) === vertical}
              onClick={() => updateField('showReplyThreadLine', vertical)}
              className={`py-2 px-2 rounded-xl border text-xs font-bold cursor-pointer flex items-center justify-center gap-2 ${
                (data.showReplyThreadLine !== false) === vertical
                  ? 'bg-purple-600 text-white border-purple-600'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <Minus aria-hidden="true" className={`w-4 h-4 ${vertical ? 'rotate-90' : ''}`} />
              {vertical ? (isId ? 'Garis Vertikal' : 'Vertical Line') : (isId ? 'Garis Horizontal' : 'Horizontal Line')}
            </button>
          ))}
        </div>
        <p className="text-[10px] text-slate-500">
          {data.showReplyThreadLine !== false
            ? (isId ? 'Balasan dihubungkan dengan garis vertikal berkesinambungan.' : 'Replies connected with a continuous vertical line.')
            : (isId ? 'Setiap balasan dipisahkan dengan garis horizontal.' : 'Replies separated with horizontal lines.')}
        </p>
      </div>

      {data.replies && data.replies.length > 0 ? (
        <div className="space-y-3">
          {data.replies.map((reply, index) => {
            const isDarkTheme = isEditorDark;
            const inputClass = isDarkTheme
              ? 'bg-slate-900 border border-slate-700 rounded px-2.5 py-1 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-purple-500'
              : 'bg-white border border-slate-200 rounded px-2.5 py-1 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-purple-500';
            const fullInputClass = isDarkTheme
              ? 'w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-purple-500'
              : 'w-full bg-white border border-slate-200 rounded px-2 py-1 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-purple-500';
            const textareaClass = isDarkTheme
              ? 'w-full bg-slate-900 border border-slate-700 rounded p-2 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-purple-500'
              : 'w-full bg-white border border-slate-200 rounded p-2 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-purple-500';
            const labelClass = isDarkTheme ? 'text-slate-400' : 'text-slate-500';

            return (
              <div
                key={reply.id}
                data-sync-theme={isDarkTheme ? 'dark' : 'light'}
                className={`rounded-xl p-3 space-y-2 relative border transition-all ${
                  isDarkTheme ? 'bg-slate-900/90 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className={`flex items-center justify-between border-b pb-2 ${isDarkTheme ? 'border-slate-800' : 'border-slate-200'}`}>
                  <span className={`text-xs font-bold ${isDarkTheme ? 'text-slate-200' : 'text-slate-700'}`}>
                    {isId ? 'Balasan' : 'Reply'} #{index + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleRemoveReply(index)}
                    className={`transition-colors ${isDarkTheme ? 'text-slate-400 hover:text-rose-400' : 'text-slate-400 hover:text-rose-600'}`}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={reply.name || ''}
                    onChange={(e) => handleUpdateReply(index, { name: e.target.value })}
                    placeholder="Name"
                    className={inputClass}
                  />
                  <input
                    type="text"
                    value={reply.handle ? reply.handle.replace(/^@/, '') : ''}
                    onChange={(e) => handleUpdateReply(index, { handle: e.target.value.replace(/^@/, '') })}
                    placeholder="username"
                    className={inputClass}
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={reply.replyingTo || ''}
                    onChange={(e) => handleUpdateReply(index, { replyingTo: e.target.value })}
                    placeholder={`Replying to: @${data.handle || 'username'}`}
                    className={inputClass}
                  />
                  <Select
                    value={reply.verified === 'blue' ? 'blue' : 'none'}
                    onValueChange={(value) => handleUpdateReply(index, { verified: value as any })}
                    className={`${inputClass} cursor-pointer`}
                  >
                    <option value="none">{isId ? 'Tanpa Lencana' : 'No Badge'}</option>
                    <option value="blue">{isId ? 'Verifikasi Biru' : 'Blue Verified'}</option>
                  </Select>
                </div>

                <ImageUploader
                  label="Avatar"
                  value={reply.avatar}
                  onChange={(url) => handleUpdateReply(index, { avatar: url })}
                />

                <textarea
                  rows={2}
                  value={reply.content || ''}
                  onChange={(e) => handleUpdateReply(index, { content: e.target.value })}
                  placeholder="Your text goes here..."
                  className={textareaClass}
                />

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <div>
                    <label className={`text-[10px] font-semibold block mb-0.5 ${labelClass}`}>{isId ? 'Waktu' : 'Time'}</label>
                    <input
                      type="text"
                      value={reply.timestamp || ''}
                      onChange={(e) => handleUpdateReply(index, { timestamp: e.target.value })}
                      placeholder="12m"
                      className={fullInputClass}
                    />
                  </div>
                  <div>
                    <label className={`text-[10px] font-semibold block mb-0.5 ${labelClass}`}>{isId ? 'Suka' : 'Likes'}</label>
                    <input
                      type="text"
                      value={reply.likes || ''}
                      onChange={(e) => handleUpdateReply(index, { likes: e.target.value })}
                      placeholder="40K"
                      className={fullInputClass}
                    />
                  </div>
                  <div>
                    <label className={`text-[10px] font-semibold block mb-0.5 ${labelClass}`}>{isId ? 'Posting Ulang' : 'Reposts'}</label>
                    <input
                      type="text"
                      value={reply.retweets || ''}
                      onChange={(e) => handleUpdateReply(index, { retweets: e.target.value })}
                      placeholder="6K"
                      className={fullInputClass}
                    />
                  </div>
                  <div>
                    <label className={`text-[10px] font-semibold block mb-0.5 ${labelClass}`}>{isId ? 'Disimpan' : 'Saves / Bookmarks'}</label>
                    <input
                      type="text"
                      value={reply.bookmarks || ''}
                      onChange={(e) => handleUpdateReply(index, { bookmarks: e.target.value })}
                      placeholder="1K"
                      className={fullInputClass}
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <label className={`flex items-center space-x-1.5 cursor-pointer text-xs font-semibold px-2.5 py-1 rounded-lg border ${isDarkTheme ? 'bg-slate-900 border-slate-800 text-slate-300' : 'bg-white border-slate-200 text-slate-700'}`}>
                    <input
                      type="checkbox"
                      checked={!!reply.isLocked}
                      onChange={(e) => handleUpdateReply(index, { isLocked: e.target.checked })}
                      className="rounded accent-purple-600 cursor-pointer"
                    />
                    <Lock aria-hidden="true" className="w-3.5 h-3.5" />
                    <span>{isId ? 'Akun Privat (Gembok)' : 'Private (Lock)'}</span>
                  </label>

                  <label className={`flex items-center space-x-1.5 cursor-pointer text-xs font-semibold px-2.5 py-1 rounded-lg border transition-all ${
                    reply.isLiked
                      ? isDarkTheme ? 'bg-purple-950/60 border-purple-800 text-purple-300' : 'bg-purple-50 border-purple-300 text-purple-700 shadow-2xs'
                      : isDarkTheme ? 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}>
                    <input
                      type="checkbox"
                      checked={!!reply.isLiked}
                      onChange={(e) => handleUpdateReply(index, { isLiked: e.target.checked })}
                      className="rounded text-purple-600 focus:ring-0 cursor-pointer accent-purple-600"
                    />
                    <span>{isId ? 'Disukai' : 'Liked'}</span>
                  </label>

                  <label className={`flex items-center space-x-1.5 cursor-pointer text-xs font-semibold px-2.5 py-1 rounded-lg border transition-all ${
                    reply.isRetweeted
                      ? isDarkTheme ? 'bg-purple-950/60 border-purple-800 text-purple-300' : 'bg-purple-50 border-purple-300 text-purple-700 shadow-2xs'
                      : isDarkTheme ? 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}>
                    <input
                      type="checkbox"
                      checked={!!reply.isRetweeted}
                      onChange={(e) => handleUpdateReply(index, { isRetweeted: e.target.checked })}
                      className="rounded text-purple-600 focus:ring-0 cursor-pointer accent-purple-600"
                    />
                    <span>{isId ? 'Posting Ulang' : 'Repost'}</span>
                  </label>

                  <label className={`flex items-center space-x-1.5 cursor-pointer text-xs font-semibold px-2.5 py-1 rounded-lg border transition-all ${
                    reply.isBookmarked
                      ? isDarkTheme ? 'bg-purple-950/60 border-purple-800 text-purple-300' : 'bg-purple-50 border-purple-300 text-purple-700 shadow-2xs'
                      : isDarkTheme ? 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}>
                    <input
                      type="checkbox"
                      checked={!!reply.isBookmarked}
                      onChange={(e) => handleUpdateReply(index, { isBookmarked: e.target.checked })}
                      className="rounded text-purple-600 focus:ring-0 cursor-pointer accent-purple-600"
                    />
                    <span>{isId ? 'Simpan' : 'Save'}</span>
                  </label>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-4 text-xs text-slate-400 italic border border-dashed border-slate-200 rounded-xl bg-slate-50/50">
          {isId ? 'Belum ada balasan. Klik "Tambah Balasan" untuk membuat percakapan Twitter/X!' : 'No replies added yet. Click "Add Reply" to create a conversation x twitter!'}
        </div>
      )}
    </div>
  );
};
