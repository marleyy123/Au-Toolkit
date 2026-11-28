import React from 'react';
import { Clock, Check, X } from 'lucide-react';

export type ChatSenderSide = 'you' | 'me';

interface Props {
  open: boolean;
  sender: ChatSenderSide;
  time: string;
  onChangeSender: (side: ChatSenderSide) => void;
  onChangeTime: (time: string) => void;
  onClose: () => void;
  onSendNow?: () => void;
}

export const LiveChatSendChooser: React.FC<Props> = ({
  open,
  sender,
  time,
  onChangeSender,
  onChangeTime,
  onClose,
  onSendNow,
}) => {
  if (!open) return null;

  return (
    <div
      data-html2canvas-ignore="true"
      className="absolute bottom-14 right-3 z-50 w-60 rounded-2xl bg-slate-900 border border-slate-700 text-white shadow-2xl p-3 space-y-2.5"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-bold uppercase tracking-wider text-purple-300">
          Send As & Time
        </span>
        <button
          type="button"
          onClick={onClose}
          className="p-1 rounded-full hover:bg-slate-800 text-slate-400 cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-1.5">
        <button
          type="button"
          onClick={() => onChangeSender('you')}
          className={`py-1.5 px-2 rounded-lg text-xs font-bold border cursor-pointer transition-colors ${
            sender === 'you'
              ? 'bg-purple-600 border-purple-500 text-white'
              : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
          }`}
        >
          You (Left)
        </button>
        <button
          type="button"
          onClick={() => onChangeSender('me')}
          className={`py-1.5 px-2 rounded-lg text-xs font-bold border cursor-pointer transition-colors ${
            sender === 'me'
              ? 'bg-purple-600 border-purple-500 text-white'
              : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
          }`}
        >
          Me (Right)
        </button>
      </div>

      <div className="flex items-center gap-1.5">
        <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
        <input
          type="text"
          value={time}
          onChange={(e) => onChangeTime(e.target.value)}
          placeholder="10:42"
          className="flex-1 bg-slate-800 border border-slate-600 rounded-lg px-2.5 py-1 text-xs text-white outline-none focus:border-purple-400"
        />
      </div>

      <div className="flex justify-end gap-1.5 pt-0.5">
        <button
          type="button"
          onClick={onClose}
          className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-slate-800 hover:bg-slate-700 cursor-pointer"
        >
          Save Default
        </button>
        {onSendNow && (
          <button
            type="button"
            onClick={() => {
              onSendNow();
              onClose();
            }}
            className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-purple-600 hover:bg-purple-500 flex items-center gap-1 cursor-pointer"
          >
            <Check className="w-3 h-3" />
            <span>Send</span>
          </button>
        )}
      </div>
    </div>
  );
};
