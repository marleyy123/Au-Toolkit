import React, { useState } from 'react';
import { Mic, Send, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export interface ChatVoiceNoteSendPayload {
  side: 'incoming' | 'outgoing';
  duration: string;
  time?: string;
  senderName?: string;
}

interface ChatVoiceNoteDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeSide?: 'incoming' | 'outgoing';
  onSelectSide?: (side: 'incoming' | 'outgoing') => void;
  sendTime?: string;
  onChangeSendTime?: (val: string) => void;
  showTimePicker?: boolean;
  isGroupChat?: boolean;
  groupMembers?: string[];
  activeSenderName?: string | null;
  onSelectGroupMember?: (member: string) => void;
  theme?: 'dark' | 'light';
  accentColor?: string;
  className?: string;
  onSendVoiceNote: (payload: ChatVoiceNoteSendPayload) => void;
}

export const ChatVoiceNoteDrawer: React.FC<ChatVoiceNoteDrawerProps> = ({
  isOpen,
  onClose,
  activeSide = 'outgoing',
  onSelectSide,
  sendTime = '12.00',
  onChangeSendTime,
  showTimePicker = true,
  isGroupChat = false,
  groupMembers = [],
  activeSenderName,
  onSelectGroupMember,
  theme = 'light',
  className = '',
  onSendVoiceNote,
}) => {
  const { language } = useLanguage();
  const isId = language === 'id';
  const [duration, setDuration] = useState('0:14');
  const isDark = theme === 'dark';

  if (!isOpen) return null;

  return (
    <div
      data-html2canvas-ignore="true"
      onClick={(e) => e.stopPropagation()}
      className={`rounded-2xl border p-3 shadow-xl space-y-2.5 ${
        isDark
          ? 'bg-neutral-900 border-white/15 text-white'
          : 'bg-white border-neutral-200 text-neutral-900'
      } ${className}`}
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold flex items-center gap-1.5">
          <Mic className="w-3.5 h-3.5 text-purple-500" />
          <span>{isId ? 'Kirim Pesan Suara' : 'Send Voice Note'}</span>
        </span>
        <button
          type="button"
          onClick={onClose}
          className="p-1 rounded-full hover:bg-black/10 dark:hover:bg-white/10 cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-1.5">
        <button
          type="button"
          onClick={() => onSelectSide?.('incoming')}
          className={`py-1.5 rounded-lg text-[11px] font-bold cursor-pointer ${
            activeSide === 'incoming'
              ? 'bg-purple-600 text-white'
              : isDark
              ? 'bg-white/10 text-neutral-300'
              : 'bg-neutral-100 text-neutral-700'
          }`}
        >
          {isId ? 'Kiri (Masuk)' : 'Left (Incoming)'}
        </button>
        <button
          type="button"
          onClick={() => onSelectSide?.('outgoing')}
          className={`py-1.5 rounded-lg text-[11px] font-bold cursor-pointer ${
            activeSide === 'outgoing'
              ? 'bg-purple-600 text-white'
              : isDark
              ? 'bg-white/10 text-neutral-300'
              : 'bg-neutral-100 text-neutral-700'
          }`}
        >
          {isId ? 'Kanan (Saya)' : 'Right (Me)'}
        </button>
      </div>

      {isGroupChat && groupMembers.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {groupMembers.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => onSelectGroupMember?.(m)}
              className={`px-2 py-0.5 rounded-full text-[10px] font-semibold cursor-pointer ${
                activeSenderName === m
                  ? 'bg-purple-600 text-white'
                  : isDark
                  ? 'bg-white/10 text-neutral-300'
                  : 'bg-neutral-100 text-neutral-700'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      )}

      <div className="flex items-center gap-2">
        <input
          type="text"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
          placeholder="0:14"
          className={`flex-1 px-2.5 py-1.5 rounded-lg border text-xs font-mono ${
            isDark
              ? 'bg-black border-white/15 text-white'
              : 'bg-neutral-50 border-neutral-200 text-neutral-900'
          }`}
        />
        {showTimePicker && onChangeSendTime && (
          <input
            type="text"
            value={sendTime}
            onChange={(e) => onChangeSendTime(e.target.value)}
            placeholder="12.00"
            className={`w-20 px-2 py-1.5 rounded-lg border text-xs font-mono ${
              isDark
                ? 'bg-black border-white/15 text-white'
                : 'bg-neutral-50 border-neutral-200 text-neutral-900'
            }`}
          />
        )}
        <button
          type="button"
          onClick={() => {
            onSendVoiceNote({
              side: activeSide,
              duration: duration.trim() || '0:14',
              time: sendTime,
              senderName: activeSide === 'incoming' && activeSenderName ? activeSenderName : undefined,
            });
            onClose();
          }}
          className="px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
        >
          <Send className="w-3 h-3" />
          <span>{isId ? 'Kirim' : 'Send'}</span>
        </button>
      </div>
    </div>
  );
};
