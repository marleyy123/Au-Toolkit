import React from 'react';
import {
  ArrowLeft,
  Check,
  CheckCheck,
  Clock,
  CornerUpLeft,
  MoreHorizontal,
  Trash2,
  UserRound,
} from 'lucide-react';

export type ChatMenuSubView = 'main' | 'time' | 'sender' | 'more';

interface ChatContextSubViewsProps {
  subView: ChatMenuSubView;
  setSubView: (view: ChatMenuSubView) => void;
  isId: boolean;
  isGroupChat: boolean;
  timeInput: string;
  setTimeInput: (v: string) => void;
  senderInput: string;
  setSenderInput: (v: string) => void;
  onReply?: () => void;
  onChangeSenderName?: (name: string) => void;
  onSaveTime?: (newTime: string, mode?: 'single' | 'step_1' | 'same') => void;
  onToggleReadStatus?: () => void;
  readStatusLabel?: string;
  extraActions?: React.ReactNode;
  onDelete?: () => void;
  onClose: () => void;
}

export const ChatContextSubViews: React.FC<ChatContextSubViewsProps> = ({
  subView,
  setSubView,
  isId,
  isGroupChat,
  timeInput,
  setTimeInput,
  senderInput,
  setSenderInput,
  onReply,
  onChangeSenderName,
  onSaveTime,
  onToggleReadStatus,
  readStatusLabel,
  extraActions,
  onDelete,
  onClose,
}) => {
  if (subView === 'main') {
    return (
      <div className="py-1 flex flex-col">
        {onReply && (
          <button
            type="button"
            onClick={() => {
              onReply();
              onClose();
            }}
            className="w-full px-3.5 py-1.5 flex items-center gap-3 text-[12.5px] font-medium text-white hover:bg-white/10 transition-colors cursor-pointer text-left"
          >
            <CornerUpLeft className="w-4 h-4 text-white/85 shrink-0" />
            <span>{isId ? 'Balas' : 'Reply'}</span>
          </button>
        )}

        {isGroupChat && onChangeSenderName && (
          <button
            type="button"
            onClick={() => setSubView('sender')}
            className="w-full px-3.5 py-1.5 flex items-center gap-3 text-[12.5px] font-medium text-white hover:bg-white/10 transition-colors cursor-pointer text-left"
          >
            <UserRound className="w-4 h-4 text-white/85 shrink-0" />
            <span>{isId ? 'Nama pengirim' : 'Sender name'}</span>
          </button>
        )}

        {onSaveTime && (
          <button
            type="button"
            onClick={() => setSubView('time')}
            className="w-full px-3.5 py-1.5 flex items-center gap-3 text-[12.5px] font-medium text-white hover:bg-white/10 transition-colors cursor-pointer text-left"
          >
            <Clock className="w-4 h-4 text-white/85 shrink-0" />
            <span>{isId ? 'Ubah waktu' : 'Change time'}</span>
          </button>
        )}

        <div className="h-px bg-white/10 my-1 mx-2" />

        {(onToggleReadStatus || extraActions) && (
          <button
            type="button"
            onClick={() => setSubView('more')}
            className="w-full px-3.5 py-1.5 flex items-center gap-3 text-[12.5px] font-medium text-white hover:bg-white/10 transition-colors cursor-pointer text-left"
          >
            <MoreHorizontal className="w-4 h-4 text-white/85 shrink-0" />
            <span>{isId ? 'Lainnya...' : 'More...'}</span>
          </button>
        )}

        {onDelete && (
          <button
            type="button"
            onClick={() => {
              onDelete();
              onClose();
            }}
            className="w-full px-3.5 py-1.5 flex items-center gap-3 text-[12.5px] font-medium text-[#ff453a] hover:bg-red-500/15 transition-colors cursor-pointer text-left"
          >
            <Trash2 className="w-4 h-4 shrink-0" />
            <span>{isId ? 'Hapus' : 'Delete'}</span>
          </button>
        )}
      </div>
    );
  }

  if (subView === 'time' && onSaveTime) {
    return (
      <div className="p-2.5 flex flex-col gap-2">
        <div className="flex items-center gap-2 border-b border-white/10 pb-1.5">
          <button
            type="button"
            onClick={() => setSubView('main')}
            className="p-1 rounded-full hover:bg-white/10 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
          <span className="text-[12px] font-semibold">{isId ? 'Ubah waktu' : 'Change time'}</span>
        </div>
        <input
          type="text"
          autoFocus
          value={timeInput}
          onChange={(e) => setTimeInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              onSaveTime(timeInput, 'single');
              onClose();
            }
          }}
          placeholder="19:19"
          className="w-full bg-white/10 border border-white/15 rounded-lg px-2.5 py-1.5 text-[12px] text-white outline-none focus:border-purple-400"
        />
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              onSaveTime(timeInput, 'single');
              onClose();
            }}
            className="flex-1 py-1 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-[11px] font-semibold flex items-center justify-center gap-1 cursor-pointer"
          >
            <Check className="w-3 h-3" />
            <span>{isId ? 'Terapkan' : 'Apply'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              onSaveTime(timeInput, 'step_1');
              onClose();
            }}
            className="px-2 py-1 rounded-lg bg-white/12 hover:bg-white/20 text-[10.5px] font-semibold cursor-pointer"
            title={isId ? 'Terapkan +1 menit ke pesan bawah' : 'Cascade +1 minute downward'}
          >
            +1m↓
          </button>
          <button
            type="button"
            onClick={() => {
              onSaveTime(timeInput, 'same');
              onClose();
            }}
            className="px-2 py-1 rounded-lg bg-white/12 hover:bg-white/20 text-[10.5px] font-semibold cursor-pointer"
            title={isId ? 'Terapkan waktu sama ke bawah' : 'Apply same time downward'}
          >
            {isId ? 'Sama↓' : 'Same↓'}
          </button>
        </div>
      </div>
    );
  }

  if (subView === 'sender') {
    return (
      <div className="p-2.5 flex flex-col gap-2">
        <div className="flex items-center gap-2 border-b border-white/10 pb-1.5">
          <button
            type="button"
            onClick={() => setSubView('main')}
            className="p-1 rounded-full hover:bg-white/10 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
          <span className="text-[12px] font-semibold">{isId ? 'Nama Pengirim' : 'Sender Name'}</span>
        </div>
        {onChangeSenderName && (
          <div className="flex flex-col gap-1.5">
            <label className="text-[10.5px] text-white/60 font-medium">
              {isId ? 'Nama Pengirim' : 'Sender Name'}
            </label>
            <div className="flex items-center gap-1.5">
              <input
                type="text"
                value={senderInput}
                onChange={(e) => setSenderInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    onChangeSenderName(senderInput);
                    onClose();
                  }
                }}
                placeholder={isId ? 'Nama pengirim...' : 'Sender name...'}
                className="flex-1 min-w-0 bg-white/10 border border-white/15 rounded-lg px-2 py-1 text-[11.5px] text-white outline-none"
              />
              <button
                type="button"
                onClick={() => {
                  onChangeSenderName(senderInput);
                  onClose();
                }}
                className="px-2 py-1 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-[11px] font-semibold cursor-pointer"
              >
                {isId ? 'Simpan' : 'Save'}
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="p-1.5 flex flex-col gap-0.5">
      <div className="flex items-center gap-2 px-2 py-1 border-b border-white/10 mb-0.5">
        <button
          type="button"
          onClick={() => setSubView('main')}
          className="p-1 rounded-full hover:bg-white/10 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
        </button>
        <span className="text-[12px] font-semibold">{isId ? 'Opsi lainnya' : 'More options'}</span>
      </div>

      {onToggleReadStatus && (
        <button
          type="button"
          onClick={() => {
            onToggleReadStatus();
            onClose();
          }}
          className="w-full px-3 py-1.5 flex items-center gap-2.5 text-[12px] font-medium text-white hover:bg-white/10 rounded-lg cursor-pointer text-left"
        >
          <CheckCheck className="w-3.5 h-3.5 text-sky-400 shrink-0" />
          <span>{readStatusLabel || (isId ? 'Ubah status baca' : 'Toggle read status')}</span>
        </button>
      )}

      {extraActions && (
        <div className="px-2 py-1.5 border-t border-white/10 mt-0.5 flex flex-wrap items-center gap-1.5">
          {extraActions}
        </div>
      )}
    </div>
  );
};
