import React, { useState, useEffect } from 'react';
import {
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  CheckCheck,
  Clock,
  Pencil,
  Trash2,
  X,
  Check,
} from 'lucide-react';

const QUICK_EMOJIS = ['❤️', '😂', '😮', '😢', '🙏', '👍', '🔥'];

export interface ChatBubbleAnchorRect {
  top: number;
  left: number;
  width: number;
  height: number;
  right?: number;
  bottom?: number;
  containerWidth?: number;
  containerHeight?: number;
}

interface Props {
  open?: boolean;
  isOpen?: boolean;
  anchorRect?: ChatBubbleAnchorRect;
  showEmojiBar?: boolean;
  isOutgoing: boolean;
  text?: string;
  time?: string;
  isRead?: boolean;
  canMoveUp?: boolean;
  canMoveDown?: boolean;
  activeReaction?: string;
  onSelectReaction?: (emoji: string) => void;
  onReply?: () => void;
  onEdit?: () => void;
  onCopy?: () => void;
  onToggleSide?: () => void;
  onDuplicate?: () => void;
  onClose: () => void;
  onMoveUp?: () => void;
  onMoveDown?: () => void;
  onSetSide?: (isOutgoing: boolean) => void;
  onUpdateText?: (text: string) => void;
  onUpdateTime?: (time: string) => void;
  onToggleRead?: () => void;
  onSelectEmoji?: (emoji: string) => void;
  onDelete?: () => void;
  [key: string]: any;
}

export const ChatBubbleContextMenu: React.FC<Props> = ({
  open,
  isOpen,
  showEmojiBar = true,
  isOutgoing,
  text = '',
  time = '',
  isRead,
  canMoveUp = false,
  canMoveDown = false,
  onClose,
  onMoveUp,
  onMoveDown,
  onSetSide,
  onToggleSide,
  onUpdateText,
  onUpdateTime,
  onToggleRead,
  onSelectEmoji,
  onSelectReaction,
  onDelete,
}) => {
  const visible = open ?? isOpen ?? false;
  const [editing, setEditing] = useState(false);
  const [draftText, setDraftText] = useState(text);
  const [draftTime, setDraftTime] = useState(time);

  useEffect(() => {
    setDraftText(text);
    setDraftTime(time);
    setEditing(false);
  }, [text, time, visible]);

  if (!visible) return null;

  return (
    <div
      data-html2canvas-ignore="true"
      className={`absolute z-50 flex flex-col gap-1.5 ${
        isOutgoing ? 'right-0 items-end' : 'left-0 items-start'
      } -top-2 -translate-y-full`}
      onClick={(e) => e.stopPropagation()}
    >
      {/* 2x Click Emoji Reaction Bar */}
      {showEmojiBar && onSelectEmoji && (
        <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-slate-900/95 border border-slate-700 shadow-xl">
          {QUICK_EMOJIS.map((em) => (
            <button
              key={em}
              type="button"
              onClick={() => onSelectEmoji(em)}
              className="w-7 h-7 rounded-full hover:bg-white/15 flex items-center justify-center text-base transition-transform hover:scale-125 cursor-pointer"
            >
              {em}
            </button>
          ))}
        </div>
      )}

      {/* Bubble Control Toolbar */}
      <div className="rounded-xl bg-slate-900/95 border border-slate-700 text-white shadow-2xl p-1.5 space-y-1.5 min-w-[210px]">
        <div className="flex items-center justify-between gap-1">
          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={!isOutgoing}
              onClick={() => onSetSide(false)}
              title="Move to Left (You)"
              className="p-1.5 rounded-lg bg-purple-600/80 hover:bg-purple-500 disabled:opacity-30 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              disabled={isOutgoing}
              onClick={() => onSetSide(true)}
              title="Move to Right (Me)"
              className="p-1.5 rounded-lg bg-purple-600/80 hover:bg-purple-500 disabled:opacity-30 cursor-pointer"
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              disabled={!canMoveUp}
              onClick={onMoveUp}
              title="Move Up"
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-30 cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              disabled={!canMoveDown}
              onClick={onMoveDown}
              title="Move Down"
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-30 cursor-pointer"
            >
              <ArrowDown className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex items-center gap-1">
            {onToggleRead && (
              <button
                type="button"
                onClick={onToggleRead}
                title="Toggle Blue Check / Read"
                className={`p-1.5 rounded-lg cursor-pointer ${
                  isRead ? 'bg-sky-500/25 text-sky-400' : 'bg-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                <CheckCheck className="w-3.5 h-3.5" />
              </button>
            )}
            <button
              type="button"
              onClick={() => setEditing((v) => !v)}
              title="Edit message & time"
              className={`p-1.5 rounded-lg cursor-pointer ${
                editing ? 'bg-purple-600 text-white' : 'bg-slate-800 hover:bg-slate-700'
              }`}
            >
              <Pencil className="w-3.5 h-3.5" />
            </button>
            {onDelete && (
              <button
                type="button"
                onClick={onDelete}
                title="Delete bubble"
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-rose-600 text-rose-400 hover:text-white cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {editing && (
          <div className="pt-1 border-t border-slate-700/80 space-y-1.5">
            <textarea
              rows={2}
              value={draftText}
              onChange={(e) => setDraftText(e.target.value)}
              placeholder="Edit message..."
              className="w-full bg-slate-800 border border-slate-600 rounded-lg px-2 py-1 text-xs text-white outline-none focus:border-purple-400"
            />
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <input
                type="text"
                value={draftTime}
                onChange={(e) => setDraftTime(e.target.value)}
                placeholder="10:42"
                className="flex-1 bg-slate-800 border border-slate-600 rounded-lg px-2 py-1 text-xs text-white outline-none focus:border-purple-400"
              />
              <button
                type="button"
                onClick={() => {
                  onUpdateText(draftText);
                  onUpdateTime(draftTime);
                  setEditing(false);
                }}
                className="px-2.5 py-1 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
              >
                <Check className="w-3 h-3" />
                <span>Save</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
