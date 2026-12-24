import React, { useEffect, useState } from 'react';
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
import { useLanguage } from '../context/LanguageContext';
import { getAppleEmojiImageUrl } from '../utils/emojiUtils';
import { ChatReactionBar } from './chat-bubble-menu/ChatReactionBar';
import { ChatContextSubViews, ChatMenuSubView } from './chat-bubble-menu/ChatContextSubViews';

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

export interface ChatBubbleContextMenuProps {
  open?: boolean;
  isOpen?: boolean;
  anchorRect?: ChatBubbleAnchorRect | null;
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
  onEditText?: () => void;
  onCopy?: () => void;
  onToggleSide?: () => void;
  onChangeSender?: () => void;
  isGroupChat?: boolean;
  senderName?: string;
  onChangeSenderName?: (name: string) => void;
  currentTime?: string;
  onSaveTime?: (newTime: string, mode?: 'single' | 'step_1' | 'same') => void;
  onDuplicate?: () => void;
  onToggleReadStatus?: () => void;
  readStatusLabel?: string;
  extraActions?: React.ReactNode;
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

export const ChatBubbleContextMenu: React.FC<ChatBubbleContextMenuProps> = ({
  open,
  isOpen,
  anchorRect,
  showEmojiBar = true,
  isOutgoing,
  text = '',
  time = '',
  isRead,
  canMoveUp = false,
  canMoveDown = false,
  activeReaction,
  onSelectReaction,
  onReply,
  isGroupChat = false,
  senderName = '',
  onChangeSenderName,
  currentTime = '',
  onSaveTime,
  onToggleReadStatus,
  readStatusLabel,
  extraActions,
  onClose,
  onMoveUp,
  onMoveDown,
  onSetSide,
  onUpdateText,
  onUpdateTime,
  onToggleRead,
  onSelectEmoji,
  onDelete,
}) => {
  const { isId } = useLanguage();
  const visible = open ?? isOpen ?? false;

  // Root-anchored modal state (TikTok DM, Instagram DM, LINE Chat)
  const [subView, setSubView] = useState<ChatMenuSubView>('main');
  const [showMoreEmojis, setShowMoreEmojis] = useState(false);
  const [customEmojiInput, setCustomEmojiInput] = useState('');
  const [timeInput, setTimeInput] = useState(currentTime || time || '');
  const [senderInput, setSenderInput] = useState(senderName || '');

  // Inline bubble state (WhatsApp Chat)
  const [editing, setEditing] = useState(false);
  const [draftText, setDraftText] = useState(text);
  const [draftTime, setDraftTime] = useState(time);

  useEffect(() => {
    setDraftText(text);
    setDraftTime(time);
    setEditing(false);
  }, [text, time, visible]);

  useEffect(() => {
    if (visible) {
      setSubView('main');
      setShowMoreEmojis(false);
      setCustomEmojiInput('');
      setTimeInput(currentTime || time || '');
      setSenderInput(senderName || '');
    }
  }, [visible, anchorRect, currentTime, time, senderName]);

  useEffect(() => {
    if (!visible || !anchorRect) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [visible, anchorRect, onClose]);

  if (!visible) return null;

  // Mode 1: Root-anchored context menu with reaction bar & subviews
  if (anchorRect) {
    const containerWidth = anchorRect.containerWidth ?? 380;
    const containerHeight = anchorRect.containerHeight ?? 675;
    const rightEdge = anchorRect.right ?? anchorRect.left + anchorRect.width;

    const pillWidth = Math.min(328, containerWidth - 16);
    const menuWidth = 204;
    const pillHeight = 40;
    const approxMenuHeight = subView === 'main' ? 276 : 210;
    const gap = 6;
    const totalHeight = pillHeight + gap + approxMenuHeight;

    const rawPillLeft = isOutgoing ? rightEdge - pillWidth : anchorRect.left;
    const pillLeft = Math.max(8, Math.min(containerWidth - pillWidth - 8, rawPillLeft));

    const rawMenuLeft = isOutgoing ? rightEdge - menuWidth : anchorRect.left;
    const menuLeft = Math.max(8, Math.min(containerWidth - menuWidth - 8, rawMenuLeft));

    let stackTop = anchorRect.top - pillHeight - 6;
    if (stackTop + totalHeight > containerHeight - 8) {
      stackTop = containerHeight - totalHeight - 8;
    }
    if (stackTop < 8) {
      stackTop = 8;
    }

    const menuTop = stackTop + pillHeight + gap;

    const handlePickEmoji = (emoji: string) => {
      const cb = onSelectReaction || onSelectEmoji;
      if (!cb) return;
      const next = activeReaction === emoji ? '' : emoji;
      cb(next);
      onClose();
    };

    return (
      <div
        data-html2canvas-ignore="true"
        data-export-ignore="true"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onClose();
        }}
        className="absolute inset-0 z-50 bg-black/20 backdrop-blur-[0.5px] select-none print:hidden"
      >
        <ChatReactionBar
          pillLeft={pillLeft}
          stackTop={stackTop}
          pillWidth={pillWidth}
          pillHeight={pillHeight}
          activeReaction={activeReaction}
          showMoreEmojis={showMoreEmojis}
          customEmojiInput={customEmojiInput}
          isId={isId}
          onToggleMoreEmojis={() => setShowMoreEmojis((v) => !v)}
          onCustomEmojiChange={setCustomEmojiInput}
          onPickEmoji={handlePickEmoji}
        />

        <div
          onClick={(e) => e.stopPropagation()}
          style={{
            left: `${menuLeft}px`,
            top: `${showMoreEmojis ? menuTop + 74 : menuTop}px`,
            width: `${menuWidth}px`,
            maxHeight: `${Math.max(180, containerHeight - (showMoreEmojis ? menuTop + 82 : menuTop + 8))}px`,
          }}
          className="absolute z-51 rounded-[16px] bg-[#232325]/96 border border-white/12 shadow-2xl text-white overflow-y-auto no-scrollbar backdrop-blur-xl"
        >
          <ChatContextSubViews
            subView={subView}
            setSubView={setSubView}
            isId={isId}
            isGroupChat={isGroupChat}
            timeInput={timeInput}
            setTimeInput={setTimeInput}
            senderInput={senderInput}
            setSenderInput={setSenderInput}
            onReply={onReply}
            onChangeSenderName={onChangeSenderName}
            onSaveTime={onSaveTime}
            onToggleReadStatus={onToggleReadStatus || onToggleRead}
            readStatusLabel={readStatusLabel}
            extraActions={extraActions}
            onDelete={onDelete}
            onClose={onClose}
          />
        </div>
      </div>
    );
  }

  // Mode 2: Inline bubble toolbar (WhatsApp Chat) with Apple iOS emojis
  return (
    <div
      data-html2canvas-ignore="true"
      className={`absolute z-50 flex flex-col gap-1.5 ${
        isOutgoing ? 'right-0 items-end' : 'left-0 items-start'
      } -top-2 -translate-y-full`}
      onClick={(e) => e.stopPropagation()}
    >
      {showEmojiBar && (onSelectEmoji || onSelectReaction) && (
        <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-slate-900/95 border border-slate-700 shadow-xl">
          {QUICK_EMOJIS.map((em) => (
            <button
              key={em}
              type="button"
              onClick={() => (onSelectEmoji || onSelectReaction)?.(em)}
              className="w-7 h-7 rounded-full hover:bg-white/15 flex items-center justify-center transition-transform hover:scale-125 cursor-pointer"
            >
              <img
                src={getAppleEmojiImageUrl(em)}
                alt={em}
                className="w-5 h-5 object-contain pointer-events-none select-none"
              />
            </button>
          ))}
        </div>
      )}

      <div className="rounded-xl bg-slate-900/95 border border-slate-700 text-white shadow-2xl p-1.5 space-y-1.5 min-w-[210px]">
        <div className="flex items-center justify-between gap-1">
          <div className="flex items-center gap-1">
            {onSetSide && (
              <>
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
              </>
            )}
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
            {(onUpdateText || onUpdateTime) && (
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
            )}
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
            {onUpdateText && (
              <textarea
                rows={2}
                value={draftText}
                onChange={(e) => setDraftText(e.target.value)}
                placeholder="Edit message..."
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-2 py-1 text-xs text-white outline-none focus:border-purple-400"
              />
            )}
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
                  onUpdateText?.(draftText);
                  onUpdateTime?.(draftTime);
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
