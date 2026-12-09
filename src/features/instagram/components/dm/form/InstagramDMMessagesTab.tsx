import React from 'react';
import {
  Ban,
  FileText,
  Image as ImageIcon,
  Keyboard,
  MapPin,
  MessageSquare,
  Mic,
  Plus,
  ShieldAlert,
  Smile,
  Trash2,
} from 'lucide-react';
import { InstagramDMData, InstagramDMMessage } from '../../../../../types';
import { ImageUploader } from '../../../../../components/FormControls';
import {
  ChatFormQuickAddBar,
  QuickAddCallIcon,
  QuickAddMissedCallIcon,
  QuickAddMissedVideoIcon,
  QuickAddVideoCallIcon,
  QuickAddViewOnceIcon,
} from '../../../../../components/ChatFormQuickAddBar';
import { Select } from '../../../../../components/ui/Select';
import { renderIosEmojis } from '../../../../../utils/emojiUtils';
import { useLanguage } from '../../../../../context/LanguageContext';
import { useTheme } from '../../../../../context/ThemeContext';
import { InstagramDMNoteReplyEditor } from '../noteReply/InstagramDMNoteReplyEditor';

interface Props {
  data: InstagramDMData;
  onChange: (data: InstagramDMData) => void;
  handleAddMessageWithSender: (sender: 'incoming' | 'outgoing', type?: InstagramDMMessage['type']) => void;
  handleUpdateMessage: (id: string, updated: Partial<InstagramDMMessage>) => void;
  handleDeleteMessage: (id: string) => void;
}

export const InstagramDMMessagesTab: React.FC<Props> = ({
  data,
  onChange,
  handleAddMessageWithSender,
  handleUpdateMessage,
  handleDeleteMessage,
}) => {
  const { isId } = useLanguage();
  const { isDark: isEditorDark } = useTheme();

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-4 shadow-sm">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
          Chat Messages ({data.messages?.length || 0})
        </h3>
      </div>

      <ChatFormQuickAddBar
        isDark={isEditorDark}
        leftLabel={isId ? 'Kamu' : 'You'}
        rightLabel={isId ? 'Aku' : 'Me'}
        items={[
          { id: 'text', label: isId ? 'Pesan' : 'Message', bg: '#a855f7', icon: <MessageSquare className="w-4.5 h-4.5" /> },
          { id: 'image', label: isId ? 'Foto' : 'Photo', bg: '#2563eb', icon: <ImageIcon className="w-4.5 h-4.5" /> },
          { id: 'voice_note', label: isId ? 'Suara' : 'Voice', bg: '#9333ea', icon: <Mic className="w-4.5 h-4.5" /> },
          { id: 'view_once', label: isId ? 'Sekali Lihat' : 'View 1x', bg: '#7c3aed', icon: <QuickAddViewOnceIcon /> },
          { id: 'document', label: isId ? 'File' : 'Document', bg: '#4f46e5', icon: <FileText className="w-4.5 h-4.5" /> },
          { id: 'location', label: isId ? 'Lokasi' : 'Location', bg: '#10b981', icon: <MapPin className="w-4.5 h-4.5" /> },
          { id: 'call', label: isId ? 'Panggilan' : 'Call', bg: '#059669', icon: <QuickAddCallIcon /> },
          { id: 'video_call', label: isId ? 'Video Call' : 'Video Call', bg: '#64748b', icon: <QuickAddVideoCallIcon bg="#64748b" /> },
          { id: 'missed_call', label: isId ? 'Tak Terjawab' : 'Missed', bg: '#e11d48', icon: <QuickAddMissedCallIcon /> },
          { id: 'missed_video_call', label: isId ? 'Vid Tak Terjawab' : 'Missed Vid', bg: '#dc2626', icon: <QuickAddMissedVideoIcon bg="#dc2626" /> },
          { id: 'sticker', label: isId ? 'Stiker' : 'Sticker', bg: '#ec4899', icon: <Smile className="w-4.5 h-4.5" /> },
          { id: 'typing', label: isId ? 'Mengetik' : 'Typing', bg: '#475569', icon: <Keyboard className="w-4.5 h-4.5" />, requiresSide: false },
          { id: 'deleted', label: isId ? 'Batalkan Kirim' : 'Unsent', bg: '#6b7280', icon: <Ban className="w-4.5 h-4.5" /> },
          { id: 'system', label: isId ? 'Sistem' : 'System', bg: '#d97706', icon: <ShieldAlert className="w-4.5 h-4.5" />, requiresSide: false },
        ]}
        onAdd={(id, side) =>
          handleAddMessageWithSender(side, id as InstagramDMMessage['type'])
        }
      />

      <div className="space-y-4">
        {(data.messages || []).map((msg, index) => {
          const isOutgoing = msg.sender === 'outgoing';
          const lastOutgoingIndex = (data.messages || []).reduce(
            (lastIndex, message, messageIndex) => message.sender === 'outgoing' ? messageIndex : lastIndex,
            -1,
          );
          const isLastOutgoing = index === lastOutgoingIndex;
          const isSeenChecked = isOutgoing && (msg.showSeen !== undefined
            ? msg.showSeen
            : data.showSeenStatus !== false && isLastOutgoing);
          const rawSeenText = msg.seenText !== undefined && msg.seenText !== '' ? msg.seenText : (data.seenText ?? '');
          const seenInputValue = rawSeenText === 'Seen 56m ago' || rawSeenText === 'Dilihat 56m lalu' ? '' : rawSeenText;
          const isDarkTheme = isEditorDark;
          const cardBgClass = isEditorDark
            ? 'p-3 bg-slate-900/90 border border-slate-800 rounded-xl space-y-3 relative group'
            : 'p-3 bg-white border border-slate-200 rounded-xl space-y-3 relative group shadow-2xs';
          const innerCardBgClass = isEditorDark
            ? 'bg-slate-800/80 p-2.5 rounded-lg border border-slate-700 space-y-2'
            : 'bg-slate-50/80 p-2.5 rounded-lg border border-slate-200/80 space-y-2';
          const inputClass = isEditorDark
            ? 'w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500 transition-colors'
            : 'w-full bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500 transition-colors';
          const textareaClass = isEditorDark
            ? 'w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-purple-500 transition-colors'
            : 'w-full bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-purple-500 transition-colors';
          const labelClass = isEditorDark ? 'text-slate-300' : 'text-slate-700';

          return (
            <div
              key={msg.id}
              data-sync-theme={isDarkTheme ? 'dark' : 'light'}
              className={cardBgClass}
            >
              <div className={`flex flex-wrap items-center justify-between gap-2 border-b pb-2 ${isDarkTheme ? 'border-slate-800' : 'border-slate-100'}`}>
                <div className="flex items-center space-x-2">
                  <span className={`text-xs font-bold ${isDarkTheme ? 'text-slate-200' : 'text-slate-700'}`}>
                    {isId ? 'Pesan' : 'Message'} #{index + 1}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                      isOutgoing
                        ? 'bg-purple-600 text-white'
                        : 'bg-slate-700 text-white'
                    }`}
                  >
                    {isOutgoing ? (isId ? 'AKU (KANAN)' : 'ME (RIGHT)') : (isId ? 'KAMU (KIRI)' : 'YOU (LEFT)')}
                  </span>
                </div>

                <div className="flex items-center space-x-1 shrink-0 ml-auto">
                  <button
                    type="button"
                    onClick={() => {
                      const isNowRecalled = !msg.isRecalled;
                      handleUpdateMessage(msg.id, { isRecalled: isNowRecalled });
                    }}
                    className={`p-1.5 cursor-pointer rounded-lg transition-colors ${
                      msg.isRecalled
                        ? 'text-rose-600 bg-rose-100 dark:bg-rose-950/60 font-bold'
                        : isDarkTheme
                        ? 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                        : 'text-slate-400 hover:text-slate-700 hover:bg-slate-100'
                    }`}
                    title={
                      msg.isRecalled
                        ? (isId ? 'Batalkan Tarik Pesan' : 'Restore Message')
                        : (isId ? 'Tarik Pesan (Unsend / Recall)' : 'Unsend / Recall Message')
                    }
                  >
                    <Ban className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteMessage(msg.id)}
                    className={`p-1.5 transition-colors cursor-pointer rounded-lg ${isDarkTheme ? 'text-slate-400 hover:text-red-400 hover:bg-red-950/30' : 'text-slate-400 hover:text-red-600 hover:bg-red-50'}`}
                    title={isId ? 'Hapus Pesan' : 'Delete Message'}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className={`block text-[11px] font-semibold mb-1 ${labelClass}`}>
                    {isId ? 'Tipe Pengirim' : 'Sender Type'}
                  </label>
                  <div className={`flex rounded-lg overflow-hidden border p-0.5 ${
                    isDarkTheme ? 'border-slate-700 bg-slate-800' : 'border-slate-200 bg-white'
                  }`}>
                    <button
                      type="button"
                      onClick={() => handleUpdateMessage(msg.id, { sender: 'incoming', isThemeChange: false, isSystemMessage: false })}
                      className={`flex-1 py-1 text-[11px] font-bold rounded-md transition-colors ${
                        !isOutgoing
                          ? 'bg-purple-600 text-white'
                          : isDarkTheme ? 'text-slate-300 hover:bg-slate-700' : 'text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {isId ? 'KAMU (KIRI)' : 'YOU (LEFT)'}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleUpdateMessage(msg.id, { sender: 'outgoing', isThemeChange: false, isSystemMessage: false })}
                      className={`flex-1 py-1 text-[11px] font-bold rounded-md transition-colors ${
                        isOutgoing
                          ? 'bg-purple-600 text-white'
                          : isDarkTheme ? 'text-slate-300 hover:bg-slate-700' : 'text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {isId ? 'AKU (KANAN)' : 'ME (RIGHT)'}
                    </button>
                  </div>
                </div>

                <div>
                  <label className={`block text-[11px] font-semibold mb-1 ${labelClass}`}>
                    {isId ? 'Waktu / Jam' : 'Timestamp'}
                  </label>
                  <input
                    type="text"
                    value={msg.time || ''}
                    onChange={(e) => handleUpdateMessage(msg.id, { time: e.target.value })}
                    placeholder="12:00"
                    className={inputClass}
                  />
                </div>
              </div>

              {!isOutgoing && data.isGroupChat && (
                <div className={`space-y-2 p-2.5 rounded-lg border transition-colors ${
                  isEditorDark ? 'bg-slate-800/80 border-slate-700' : 'bg-slate-50/80 border-slate-200/80'
                }`}>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className={`block text-[10px] font-semibold mb-1 ${isEditorDark ? 'text-slate-300' : 'text-slate-700'}`}>
                        Sender Name (Group Chat)
                      </label>
                      <input
                        type="text"
                        value={msg.senderName || ''}
                        onChange={(e) => handleUpdateMessage(msg.id, { senderName: e.target.value })}
                        placeholder="username"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={`block text-[10px] font-semibold mb-1 ${isEditorDark ? 'text-slate-300' : 'text-slate-700'}`}>
                        Sender Name Color
                      </label>
                      <input
                        type="color"
                        value={msg.senderColor || '#ec4899'}
                        onChange={(e) => handleUpdateMessage(msg.id, { senderColor: e.target.value })}
                        className="w-full h-7 rounded border border-slate-300 dark:border-slate-700 cursor-pointer"
                      />
                    </div>
                  </div>
                  <ImageUploader
                    label={isId ? 'Foto Profil Pengirim Grup (Opsional)' : 'Group Sender Avatar (Optional)'}
                    value={msg.senderAvatar || ''}
                    onChange={(url) => handleUpdateMessage(msg.id, { senderAvatar: url })}
                    onClear={() => handleUpdateMessage(msg.id, { senderAvatar: '' })}
                    cropShape="round"
                  />
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-1 gap-2">
                  <label className={`block text-[11px] font-semibold ${labelClass}`}>
                    {isId ? 'Teks Pesan' : 'Message Text'}
                  </label>
                  <div className="flex items-center gap-1 flex-wrap justify-end">
                    {['❤️', '😂', '😮', '😍', '😢', '👏', '🔥', '✨', '👍', '🥹'].map((emoji) => (
                      <button
                        key={emoji}
                        type="button"
                        onClick={() => handleUpdateMessage(msg.id, { text: `${msg.text || ''}${emoji}` })}
                        className="hover:scale-125 transition-transform cursor-pointer px-0.5 text-xs inline-flex items-center"
                        title={`Insert ${emoji}`}
                      >
                        {renderIosEmojis(emoji)}
                      </button>
                    ))}
                  </div>
                </div>
                <textarea
                  rows={2}
                  value={msg.text || ''}
                  onChange={(e) => handleUpdateMessage(msg.id, { text: e.target.value })}
                  placeholder={isId ? 'Kirim pesan...' : 'Send a message'}
                  className={textareaClass}
                />
              </div>

              {isOutgoing && (
                <div className={`p-2 rounded-lg border space-y-1.5 ${isEditorDark ? 'bg-slate-800/60 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                  <label className={`flex items-center gap-2 text-[11px] font-semibold cursor-pointer ${labelClass}`}>
                    <input
                      type="checkbox"
                      checked={isSeenChecked}
                      onChange={(e) => handleUpdateMessage(msg.id, { showSeen: e.target.checked })}
                      className="rounded border-slate-300 text-purple-600 focus:ring-0 w-3.5 h-3.5 accent-purple-600 cursor-pointer"
                    />
                    <span>{isId ? 'Tampilkan status dilihat' : 'Show seen status'}</span>
                  </label>
                  {isSeenChecked && (
                    <input
                      type="text"
                      value={seenInputValue}
                      onChange={(e) => {
                        const value = e.target.value;
                        const messages = (data.messages || []).map((message) =>
                          message.id === msg.id ? { ...message, showSeen: true, seenText: value } : message,
                        );
                        onChange({ ...data, seenText: value, messages });
                      }}
                      placeholder="Seen 56m ago"
                      className={inputClass}
                    />
                  )}
                </div>
              )}

              <div className={`p-2 rounded-lg border ${isEditorDark ? 'bg-slate-800/60 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                <div className="flex items-center justify-between gap-1 flex-wrap">
                  <label className={`text-[11px] font-semibold ${labelClass}`}>
                    {isId ? 'Reaksi Emoji Pesan:' : 'Message Reaction:'}
                  </label>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {['❤️', '😂', '😮', '😍', '😢', '👏', '🔥'].map((emoji) => {
                      const isSelected = msg.reactionEmoji === emoji || (emoji === '❤️' && msg.isLiked && !msg.reactionEmoji);
                      return (
                        <button
                          key={emoji}
                          type="button"
                          onClick={() => handleUpdateMessage(msg.id, isSelected
                            ? { reactionEmoji: '', isLiked: false }
                            : { reactionEmoji: emoji, isLiked: emoji === '❤️' })}
                          className={`px-2 py-0.5 text-xs rounded-full border transition-all cursor-pointer inline-flex items-center ${
                            isSelected
                              ? 'bg-purple-600/20 border-purple-500 font-bold scale-105 shadow-2xs'
                              : isDarkTheme
                                ? 'bg-slate-900 border-slate-700 hover:bg-slate-700 text-slate-200'
                                : 'bg-white border-slate-300 hover:bg-slate-100 text-slate-700'
                          }`}
                        >
                          {renderIosEmojis(emoji)}
                        </button>
                      );
                    })}
                    {(msg.reactionEmoji || msg.isLiked) && (
                      <button
                        type="button"
                        onClick={() => handleUpdateMessage(msg.id, { reactionEmoji: '', isLiked: false })}
                        className="text-[10px] text-red-500 hover:text-red-700 font-semibold ml-1 cursor-pointer"
                      >
                        {isId ? 'Hapus' : 'Clear'}
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className={innerCardBgClass}>
                <div className="flex items-center justify-between">
                  <label className={`block text-[11px] font-bold ${isEditorDark ? 'text-slate-200' : 'text-slate-800'}`}>
                    Reply Quote Box
                  </label>
                  {(msg.showReplyQuote || msg.replyToText || msg.replyToSender) && (
                    <button
                      type="button"
                      onClick={() =>
                        handleUpdateMessage(msg.id, {
                          showReplyQuote: false,
                          replyToMessageId: '',
                          replyToText: '',
                          replyToSender: '',
                        })
                      }
                      className="text-[10px] text-red-500 hover:text-red-700 font-semibold cursor-pointer"
                    >
                      Clear Reply
                    </button>
                  )}
                </div>

                <div>
                  <label className={`block text-[10px] font-semibold mb-1 ${isEditorDark ? 'text-slate-400' : 'text-slate-600'}`}>
                    Pick Message to Reply
                  </label>
                  <Select
                    value={(() => {
                      if (msg.replyToMessageId) {
                        const foundIndex = (data.messages || []).findIndex((message) => message.id === msg.replyToMessageId);
                        if (foundIndex >= 0) return String(foundIndex);
                      }
                      if (msg.replyToText) {
                        const foundIndex = (data.messages || []).findIndex(
                          (message, messageIndex) => messageIndex !== index && (message.text === msg.replyToText || (message.imageUrl && msg.replyToText?.includes('Photo'))),
                        );
                        if (foundIndex >= 0) return String(foundIndex);
                      }
                      return '';
                    })()}
                    onValueChange={(value) => {
                      const selectedIdx = parseInt(value, 10);
                      const messagesList = data.messages || [];
                      if (!isNaN(selectedIdx) && messagesList[selectedIdx]) {
                        const targetMsg = messagesList[selectedIdx];
                        const replyText = targetMsg.text || (targetMsg.imageUrl ? '📷 Photo' : 'Message');
                        const isTargetOutgoing = targetMsg.sender === 'outgoing';
                        const senderLabel = isTargetOutgoing ? 'You replied' : 'Replied to you';
                        handleUpdateMessage(msg.id, {
                          showReplyQuote: true,
                          replyToMessageId: targetMsg.id,
                          replyToText: replyText,
                          replyToSender: senderLabel,
                        });
                      } else {
                        handleUpdateMessage(msg.id, {
                          showReplyQuote: false,
                          replyToMessageId: '',
                          replyToText: '',
                          replyToSender: '',
                        });
                      }
                    }}
                    className={`${inputClass} cursor-pointer`}
                  >
                    <option value="" disabled hidden>{isId ? '-- Pilih pesan dari obrolan ini --' : '-- Select a message from this chat --'}</option>
                    {(data.messages || [])
                      .map((m, mIdx) => ({ m, mIdx }))
                      .filter(({ mIdx }) => mIdx !== index)
                      .map(({ m, mIdx }) => {
                        const senderLabel = m.sender === 'outgoing' ? (isId ? 'AKU (KANAN)' : 'ME (RIGHT)') : (isId ? 'KAMU (KIRI)' : 'YOU (LEFT)');
                        const previewText = m.text || (m.imageUrl ? (isId ? '[Foto]' : '[Photo]') : `${isId ? 'Pesan' : 'Message'} #${mIdx + 1}`);
                        return (
                          <option key={m.id || mIdx} value={mIdx}>
                            #{mIdx + 1} ({senderLabel}): {previewText.slice(0, 35)}
                          </option>
                        );
                      })}
                  </Select>
                </div>

                {(msg.replyToText || msg.replyToSender) && (
                  <div className="space-y-2 pt-1">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <div>
                        <label className={`block text-[10px] font-semibold mb-1 ${isEditorDark ? 'text-slate-400' : 'text-slate-600'}`}>
                          Reply Header / Sender Label
                        </label>
                        <input
                          type="text"
                          value={msg.replyToSender || ''}
                          onChange={(e) => handleUpdateMessage(msg.id, { replyToSender: e.target.value })}
                          placeholder="You replied"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label className={`block text-[10px] font-semibold mb-1 ${isEditorDark ? 'text-slate-400' : 'text-slate-600'}`}>
                          Quoted Message Text
                        </label>
                        <input
                          type="text"
                          value={msg.replyToText || ''}
                          onChange={(e) => handleUpdateMessage(msg.id, { replyToText: e.target.value })}
                          placeholder="Quoted text..."
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div className={`pt-1.5 border-t space-y-1.5 ${isEditorDark ? 'border-slate-700' : 'border-slate-200/80'}`}>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <div>
                          <label className={`block text-[10px] font-semibold mb-1 ${isEditorDark ? 'text-slate-400' : 'text-slate-600'}`}>
                            Warna Garis Vertikal (Bar Color)
                          </label>
                          <div className="flex items-center space-x-1.5">
                            <input
                              type="color"
                              value={msg.replyBarColor || '#888888'}
                              onChange={(e) => handleUpdateMessage(msg.id, { replyBarColor: e.target.value })}
                              className="w-6 h-6 rounded cursor-pointer border border-slate-300 dark:border-slate-600 p-0 shrink-0"
                            />
                            <input
                              type="text"
                              value={msg.replyBarColor || ''}
                              onChange={(e) => handleUpdateMessage(msg.id, { replyBarColor: e.target.value })}
                              placeholder="Auto / Default"
                              className={`flex-1 font-mono text-[11px] ${inputClass} py-0.5`}
                            />
                          </div>
                        </div>

                        <div>
                          <label className={`block text-[10px] font-semibold mb-1 ${isEditorDark ? 'text-slate-400' : 'text-slate-600'}`}>
                            Warna Teks Balasan (Sender Color)
                          </label>
                          <div className="flex items-center space-x-1.5">
                            <input
                              type="color"
                              value={msg.replySenderColor || '#888888'}
                              onChange={(e) => handleUpdateMessage(msg.id, { replySenderColor: e.target.value })}
                              className="w-6 h-6 rounded cursor-pointer border border-slate-300 dark:border-slate-600 p-0 shrink-0"
                            />
                            <input
                              type="text"
                              value={msg.replySenderColor || ''}
                              onChange={(e) => handleUpdateMessage(msg.id, { replySenderColor: e.target.value })}
                              placeholder="Auto / Default"
                              className={`flex-1 font-mono text-[11px] ${inputClass} py-0.5`}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 pt-0.5 flex-wrap">
                        <span className={`text-[10px] font-medium ${isEditorDark ? 'text-slate-400' : 'text-slate-600'}`}>Presets:</span>
                        {[
                          { name: 'Neutral Gray', hex: '#64748b' },
                          { name: 'Sky Blue', hex: '#0284c7' },
                          { name: 'Purple', hex: '#8b5cf6' },
                          { name: 'Pink', hex: '#ec4899' },
                          { name: 'WhatsApp Green', hex: '#25D366' },
                          { name: 'Amber', hex: '#f59e0b' },
                        ].map((preset) => (
                          <button
                            key={preset.hex}
                            type="button"
                            onClick={() => handleUpdateMessage(msg.id, { replyBarColor: preset.hex, replySenderColor: preset.hex })}
                            style={{ backgroundColor: preset.hex }}
                            className="w-4 h-4 rounded-full border border-black/20 hover:scale-125 transition-transform cursor-pointer"
                            title={preset.name}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className={`p-2.5 rounded-lg border space-y-2 transition-colors ${
                isEditorDark ? 'bg-slate-800/80 border-slate-700' : 'bg-slate-50/80 border border-slate-200/80'
              }`}>
                <label className={`flex items-center space-x-2 text-xs font-bold cursor-pointer ${
                  isEditorDark ? 'text-slate-200' : 'text-slate-800'
                }`}>
                  <input
                    type="checkbox"
                    checked={msg.isStoryReply ?? false}
                    onChange={(e) => handleUpdateMessage(msg.id, { isStoryReply: e.target.checked })}
                    className="rounded border-slate-300 dark:border-slate-600 text-purple-600 focus:ring-0 w-4 h-4 accent-purple-600 cursor-pointer"
                  />
                  <span>Story Reply Message</span>
                </label>
                {(msg.isStoryReply || msg.storyReplyImageUrl) && (
                  <ImageUploader
                    label="Replied Story Image (9:16)"
                    value={msg.storyReplyImageUrl || ''}
                    onChange={(url) => handleUpdateMessage(msg.id, { storyReplyImageUrl: url, isStoryReply: true })}
                  />
                )}
              </div>

              <InstagramDMNoteReplyEditor message={msg} onChange={(patch) => handleUpdateMessage(msg.id, patch)} />

              <div className="space-y-2">
                <ImageUploader
                  label="Attached Image"
                  value={msg.imageUrl || ''}
                  onChange={(url) => handleUpdateMessage(msg.id, { imageUrl: url })}
                />
              </div>

              <div className={`p-2.5 rounded-lg border space-y-2 transition-colors ${
                isEditorDark ? 'bg-slate-800/80 border-slate-700' : 'bg-slate-50/80 border-slate-200/80'
              }`}>
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className={`text-xs font-bold ${labelClass}`}>
                      {isId ? 'Tumpukan Foto' : 'Photo Stack'}
                    </p>
                    <p className={`text-[10px] ${isEditorDark ? 'text-slate-400' : 'text-slate-500'}`}>
                      {isId ? 'Tambahkan 2–4 foto untuk tampilan bertumpuk.' : 'Add 2–4 photos for the stacked-photo layout.'}
                    </p>
                  </div>
                  {(msg.photoStack?.length || 0) < 4 && (
                    <button
                      type="button"
                      onClick={() => {
                        const current = msg.photoStack || [];
                        const next = current.length === 0 ? ['', ''] : [...current, ''];
                        handleUpdateMessage(msg.id, { photoStack: next, photoCount: next.length });
                      }}
                      className="shrink-0 inline-flex items-center gap-1 rounded-lg bg-purple-600 px-2.5 py-1.5 text-[11px] font-bold text-white hover:bg-purple-700"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      {isId ? 'Tambah Foto' : 'Add Photo'}
                    </button>
                  )}
                </div>

                {(msg.photoStack || []).map((photo, photoIndex) => (
                  <div key={`${msg.id}-photo-${photoIndex}`} className="relative rounded-lg border border-slate-200/80 dark:border-slate-700 p-2">
                    <ImageUploader
                      label={`${isId ? 'Foto' : 'Photo'} ${photoIndex + 1}`}
                      value={photo}
                      onChange={(url) => {
                        const next = [...(msg.photoStack || [])];
                        next[photoIndex] = url;
                        handleUpdateMessage(msg.id, { photoStack: next, photoCount: next.length });
                      }}
                      onClear={() => {
                        const remaining = (msg.photoStack || []).filter((_, indexToKeep) => indexToKeep !== photoIndex);
                        const next = remaining.length >= 2 ? remaining : [];
                        handleUpdateMessage(msg.id, {
                          photoStack: next,
                          photoCount: next.length,
                        });
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const remaining = (msg.photoStack || []).filter((_, indexToKeep) => indexToKeep !== photoIndex);
                        const next = remaining.length >= 2 ? remaining : [];
                        handleUpdateMessage(msg.id, { photoStack: next, photoCount: next.length });
                      }}
                      className="absolute right-2 top-2 rounded-md p-1 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30"
                      title={isId ? 'Hapus foto' : 'Remove photo'}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
