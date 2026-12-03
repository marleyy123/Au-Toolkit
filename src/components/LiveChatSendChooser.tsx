import React from 'react';
import { Clock, Check, X } from 'lucide-react';

export type ChatSenderSide = 'you' | 'me';

interface Props {
  open?: boolean;
  isOpen?: boolean;
  mode?: string;
  sender?: ChatSenderSide;
  activeSide?: 'incoming' | 'outgoing';
  time?: string;
  sendTime?: string;
  onChangeSender?: (side: ChatSenderSide) => void;
  onSelectSide?: (side: 'incoming' | 'outgoing') => void;
  onChangeTime?: (time: string) => void;
  onChangeSendTime?: (time: string) => void;
  onClose: () => void;
  onSendNow?: () => void;
  onSendLeft?: () => void;
  onSendRight?: () => void;
  onConfirm?: () => void;
  theme?: 'light' | 'dark';
  accentColor?: string;
  composerRef?: React.RefObject<HTMLDivElement | null>;
  isGroupChat?: boolean;
  groupMembers?: string[];
  activeSenderName?: string | null;
  onSelectGroupMember?: (member: string) => void;
}

export const LiveChatSendChooser: React.FC<Props> = ({
  open,
  isOpen,
  sender,
  activeSide,
  time,
  sendTime,
  onChangeSender,
  onSelectSide,
  onChangeTime,
  onChangeSendTime,
  onClose,
  onSendNow,
  onSendLeft,
  onSendRight,
  onConfirm,
  isGroupChat,
  groupMembers = [],
  activeSenderName,
  onSelectGroupMember,
}) => {
  const visible = open ?? isOpen ?? false;
  if (!visible) return null;

  const resolvedSender: ChatSenderSide =
    sender ?? (activeSide === 'incoming' ? 'you' : 'me');
  const resolvedTime = time ?? sendTime ?? '12.00';

  const handleSelect = (next: ChatSenderSide) => {
    onChangeSender?.(next);
    onSelectSide?.(next === 'you' ? 'incoming' : 'outgoing');
  };

  const handleTimeChange = (val: string) => {
    onChangeTime?.(val);
    onChangeSendTime?.(val);
  };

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
          className="text-slate-400 hover:text-white cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-1.5">
        <button
          type="button"
          onClick={() => {
            handleSelect('you');
            onSendLeft?.();
          }}
          className={`py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
            resolvedSender === 'you'
              ? 'bg-purple-600 text-white'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          You (Left)
        </button>
        <button
          type="button"
          onClick={() => {
            handleSelect('me');
            onSendRight?.();
          }}
          className={`py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
            resolvedSender === 'me'
              ? 'bg-purple-600 text-white'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          Me (Right)
        </button>
      </div>

      {isGroupChat && groupMembers.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {groupMembers.map((member) => (
            <button
              key={member}
              type="button"
              onClick={() => onSelectGroupMember?.(member)}
              className={`px-2 py-0.5 rounded-full text-[10px] font-semibold cursor-pointer ${
                activeSenderName === member
                  ? 'bg-purple-600 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {member}
            </button>
          ))}
        </div>
      )}

      <div className="flex items-center gap-2 bg-slate-800 rounded-lg px-2.5 py-1.5 border border-slate-700">
        <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
        <input
          type="text"
          value={resolvedTime}
          onChange={(e) => handleTimeChange(e.target.value)}
          placeholder="12.00"
          className="w-full bg-transparent text-xs font-mono text-white focus:outline-none"
        />
      </div>

      {(onSendNow || onConfirm) ? (
        <button
          type="button"
          onClick={() => {
            onSendNow?.();
            onConfirm?.();
            onClose();
          }}
          className="w-full py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center justify-center gap-1 cursor-pointer"
        >
          <Check className="w-3.5 h-3.5" />
          <span>{onSendNow ? 'Send Message' : 'Apply'}</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={onClose}
          className="w-full py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold cursor-pointer"
        >
          Done
        </button>
      )}
    </div>
  );
};
