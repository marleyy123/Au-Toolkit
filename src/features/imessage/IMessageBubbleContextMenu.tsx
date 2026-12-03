import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { IMessageTapback } from '../../types';
import { ChatBubbleAnchorRect } from '../../components/ChatBubbleContextMenu';
import { useLanguage } from '../../context/LanguageContext';
import {
  IMAddStickerIcon,
  IMCopyIcon,
  IMMoreCircleIcon,
  IMReplyIcon,
  IMTranslateIcon,
} from './imessage-bubble-menu/ImContextMenuIcons';
import { ImTapbackPill } from './imessage-bubble-menu/ImTapbackPill';
import {
  ImContextSubViews,
  ImMenuRow,
  ImSubView,
} from './imessage-bubble-menu/ImContextSubViews';

export interface IMessageBubbleContextMenuProps {
  isOpen: boolean;
  anchorRect: ChatBubbleAnchorRect | null;
  bubbleElement?: HTMLElement | null;
  onClose: () => void;
  isDark?: boolean;
  isOutgoing: boolean;
  messageText?: string;
  activeTapback?: IMessageTapback;
  activeReaction?: string;
  activeStickerPeek?: string;
  onSelectTapback: (tapback: IMessageTapback) => void;
  onSelectReaction: (emoji: string) => void;
  onAttachSticker?: (stickerUrlOrEmoji: string) => void;
  onReply: () => void;
  onCopy: () => void;
  onUpdateText?: (newText: string) => void;
  onEditText?: () => void;
  onChangeSender: () => void;
  isGroupChat?: boolean;
  senderName?: string;
  onChangeSenderName?: (name: string) => void;
  currentTime?: string;
  onSaveTime?: (newTime: string) => void;
  canMoveUp: boolean;
  canMoveDown: boolean;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onDuplicate: () => void;
  extraActions?: React.ReactNode;
  onDelete: () => void;
}

export const IMessageBubbleContextMenu: React.FC<IMessageBubbleContextMenuProps> = ({
  isOpen,
  anchorRect,
  bubbleElement,
  onClose,
  isDark = true,
  isOutgoing,
  messageText = '',
  activeTapback,
  activeReaction,
  activeStickerPeek,
  onSelectTapback,
  onSelectReaction,
  onAttachSticker,
  onReply,
  onCopy,
  onUpdateText,
  isGroupChat = false,
  senderName = '',
  onChangeSenderName,
  currentTime = '',
  onSaveTime,
  extraActions,
}) => {
  const { isId } = useLanguage();
  const [subView, setSubView] = useState<ImSubView>('main');
  const [showMoreEmojis, setShowMoreEmojis] = useState(false);
  const [customReactionInput, setCustomReactionInput] = useState('');
  const [translateDraft, setTranslateDraft] = useState(messageText || '');
  const [timeInput, setTimeInput] = useState(currentTime || '');
  const [senderInput, setSenderInput] = useState(senderName || '');
  const [entered, setEntered] = useState(false);

  const bubbleMirrorRef = useRef<HTMLDivElement | null>(null);
  const stickerFileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setSubView('main');
      setShowMoreEmojis(false);
      setCustomReactionInput('');
      setTranslateDraft(messageText || '');
      setTimeInput(currentTime || '');
      setSenderInput(senderName || '');
      setEntered(false);
      const raf = requestAnimationFrame(() => setEntered(true));
      return () => cancelAnimationFrame(raf);
    } else {
      setEntered(false);
    }
  }, [isOpen, anchorRect, messageText, currentTime, senderName]);

  useLayoutEffect(() => {
    const host = bubbleMirrorRef.current;
    if (!host) return;
    host.innerHTML = '';
    if (!isOpen || !bubbleElement) return;
    const cloned = bubbleElement.cloneNode(true) as HTMLElement;
    cloned
      .querySelectorAll('[data-html2canvas-ignore="true"], [data-export-ignore="true"]')
      .forEach((el) => el.remove());
    cloned.classList.remove('opacity-0');
    cloned.style.opacity = '1';
    cloned.style.visibility = 'visible';
    cloned.style.margin = '0';
    cloned.style.pointerEvents = 'none';
    cloned.style.boxSizing = 'border-box';
    if (anchorRect) {
      const exactW = Math.ceil(anchorRect.width);
      cloned.style.width = `${exactW}px`;
      cloned.style.minWidth = `${exactW}px`;
    }
    cloned.removeAttribute('draggable');
    host.appendChild(cloned);
  }, [isOpen, bubbleElement, anchorRect]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen || !anchorRect) return null;

  const { containerWidth, containerHeight } = anchorRect;
  const pad = 10;

  const isCompactSquare = containerHeight <= 400;
  const isMediumPortrait = containerHeight > 400 && containerHeight <= 520;

  const hasReactionAboveBubble = Boolean(
    (activeTapback && activeTapback !== 'none') || (activeReaction && activeReaction.trim() !== '')
  );
  const topGap = (isCompactSquare ? 12 : 16) + (hasReactionAboveBubble ? 18 : 0);
  const bottomGap = isCompactSquare ? 10 : 14;

  const pillWidth = Math.min(isCompactSquare ? 314 : 338, containerWidth - pad * 2);
  const pillHeight = isCompactSquare ? 42 : isMediumPortrait ? 46 : 50;

  const menuWidth = isCompactSquare ? 216 : isMediumPortrait ? 232 : 244;
  const rowHeight = isCompactSquare ? 34 : isMediumPortrait ? 38 : 42;
  const menuFontSize = isCompactSquare ? 13 : isMediumPortrait ? 14 : 15;
  const menuIconSize = isCompactSquare ? 17 : 19;
  const menuRadius = 15;

  const desiredMenuHeight =
    subView === 'main'
      ? rowHeight * 5 + 8
      : subView === 'sticker'
        ? 188
        : subView === 'translate'
          ? 166
          : subView === 'more'
            ? 148
            : 136;

  const rawPillLeft = isOutgoing ? anchorRect.right - pillWidth : anchorRect.left;
  const pillLeft = Math.max(pad, Math.min(containerWidth - pillWidth - pad, rawPillLeft));

  const rawMenuLeft = isOutgoing ? anchorRect.right - menuWidth : anchorRect.left;
  const menuLeft = Math.max(pad, Math.min(containerWidth - menuWidth - pad, rawMenuLeft));

  const minBubbleTop = pad + pillHeight + topGap;
  const maxBubbleTop = containerHeight - pad - desiredMenuHeight - bottomGap - anchorRect.height;

  let bubbleDisplayTop = anchorRect.top;
  if (bubbleDisplayTop < minBubbleTop) {
    bubbleDisplayTop = minBubbleTop;
  }
  if (bubbleDisplayTop > maxBubbleTop) {
    bubbleDisplayTop = Math.max(minBubbleTop, maxBubbleTop);
  }

  const pillTop = Math.max(pad, bubbleDisplayTop - topGap - pillHeight);
  const naturalMenuTop = bubbleDisplayTop + anchorRect.height + bottomGap;
  const maxMenuTopInsideViewport = Math.max(minBubbleTop, containerHeight - pad - desiredMenuHeight);
  const menuTop = Math.min(naturalMenuTop, maxMenuTopInsideViewport);
  const availableBelow = Math.max(120, containerHeight - pad - menuTop);

  const handleToggleTapback = (tap: Exclude<IMessageTapback, 'none'>) => {
    const nextTapback: IMessageTapback = activeTapback === tap ? 'none' : tap;
    onSelectTapback(nextTapback);
    onClose();
  };

  const handleToggleEmojiReaction = (emoji: string) => {
    const next = activeReaction === emoji ? '' : emoji;
    onSelectReaction(next);
    onClose();
  };

  const handleClearAllReactions = () => {
    onSelectTapback('none');
    onSelectReaction('');
    onClose();
  };

  const handleStickerFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !onAttachSticker) return;
    e.target.value = '';
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onAttachSticker(reader.result);
        onClose();
      }
    };
    reader.readAsDataURL(file);
  };

  const glassCardClass = isDark
    ? 'bg-[#252528]/92 border border-white/[0.12] shadow-[0_18px_44px_rgba(0,0,0,0.56)] backdrop-blur-2xl'
    : 'bg-white/94 border border-black/[0.08] shadow-[0_16px_40px_rgba(0,0,0,0.16)] backdrop-blur-2xl';
  const dividerThin = isDark ? 'border-b border-white/[0.11]' : 'border-b border-black/[0.08]';
  const dividerGrouped = isDark ? 'border-b-[5px] border-black/35' : 'border-b-[5px] border-black/[0.06]';
  const inputSurfaceClass = isDark
    ? 'bg-white/10 border border-white/15 text-white placeholder:text-white/45'
    : 'bg-black/[0.05] border border-black/[0.12] text-[#111111] placeholder:text-black/40';
  const subHeaderBtnHover = isDark ? 'hover:bg-white/10' : 'hover:bg-black/[0.06]';

  const hasAnyReaction = Boolean(
    (activeTapback && activeTapback !== 'none') ||
      (activeReaction && activeReaction.trim() !== '') ||
      (activeStickerPeek && activeStickerPeek.trim() !== '')
  );

  return (
    <div
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      }}
      style={{ transition: 'opacity 180ms cubic-bezier(0.16, 1, 0.3, 1)' }}
      className={`absolute inset-0 z-50 select-none ${entered ? 'opacity-100' : 'opacity-0'}`}
    >
      <input
        ref={stickerFileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleStickerFileChange}
      />

      <div
        className={`absolute inset-0 backdrop-blur-[10px] ${
          isDark ? 'bg-black/48' : 'bg-white/55'
        }`}
      />

      <div
        ref={bubbleMirrorRef}
        style={{
          left: `${anchorRect.left}px`,
          top: `${bubbleDisplayTop}px`,
          width: `${Math.ceil(anchorRect.width)}px`,
          height: `${Math.ceil(anchorRect.height)}px`,
          overflow: 'visible',
          transition: 'top 180ms cubic-bezier(0.16, 1, 0.3, 1), transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
          transform: entered ? 'scale(1)' : 'scale(0.97)',
        }}
        className={`absolute z-52 pointer-events-none ${
          isDark
            ? 'drop-shadow-[0_12px_28px_rgba(0,0,0,0.42)]'
            : 'drop-shadow-[0_10px_24px_rgba(0,0,0,0.14)]'
        }`}
      />

      <ImTapbackPill
        isDark={isDark}
        isId={isId}
        isOutgoing={isOutgoing}
        entered={entered}
        pillLeft={pillLeft}
        pillTop={pillTop}
        pillWidth={pillWidth}
        pillHeight={pillHeight}
        containerHeight={containerHeight}
        pad={pad}
        activeTapback={activeTapback}
        activeReaction={activeReaction}
        hasAnyReaction={hasAnyReaction}
        showMoreEmojis={showMoreEmojis}
        customReactionInput={customReactionInput}
        subHeaderBtnHover={subHeaderBtnHover}
        inputSurfaceClass={inputSurfaceClass}
        onToggleMoreEmojis={() => setShowMoreEmojis((v) => !v)}
        onCustomReactionChange={setCustomReactionInput}
        onToggleTapback={handleToggleTapback}
        onToggleEmojiReaction={handleToggleEmojiReaction}
        onClearAllReactions={handleClearAllReactions}
      />

      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          left: `${menuLeft}px`,
          top: `${menuTop}px`,
          width: `${menuWidth}px`,
          transition:
            'top 180ms cubic-bezier(0.16, 1, 0.3, 1), transform 180ms cubic-bezier(0.16, 1, 0.3, 1), opacity 160ms ease',
          transform: entered ? 'scale(1) translateY(0)' : 'scale(0.94) translateY(-4px)',
          opacity: entered ? 1 : 0,
          transformOrigin: isOutgoing ? 'top right' : 'top left',
        }}
        className={`absolute z-52 ${isDark ? 'text-white' : 'text-[#111111]'}`}
      >
        {subView === 'main' ? (
          <div
            style={{
              maxHeight: `${availableBelow}px`,
              borderRadius: `${menuRadius}px`,
            }}
            className={`overflow-y-auto no-scrollbar ${glassCardClass}`}
          >
            <ImMenuRow
              label={isId ? 'Balas' : 'Reply'}
              icon={<IMReplyIcon size={menuIconSize} />}
              onClick={() => {
                onReply();
                onClose();
              }}
              divider="thin"
              isDark={isDark}
              rowHeight={rowHeight}
              menuFontSize={menuFontSize}
              dividerThin={dividerThin}
              dividerGrouped={dividerGrouped}
            />
            <ImMenuRow
              label={isId ? 'Lampirkan Stiker' : 'Attach Sticker'}
              icon={<IMAddStickerIcon size={menuIconSize} />}
              onClick={() => setSubView('sticker')}
              divider="grouped"
              isDark={isDark}
              rowHeight={rowHeight}
              menuFontSize={menuFontSize}
              dividerThin={dividerThin}
              dividerGrouped={dividerGrouped}
            />
            <ImMenuRow
              label={isId ? 'Salin' : 'Copy'}
              icon={<IMCopyIcon size={menuIconSize} />}
              onClick={() => {
                onCopy();
                onClose();
              }}
              divider="thin"
              isDark={isDark}
              rowHeight={rowHeight}
              menuFontSize={menuFontSize}
              dividerThin={dividerThin}
              dividerGrouped={dividerGrouped}
            />
            <ImMenuRow
              label={isId ? 'Terjemahkan' : 'Translate'}
              icon={<IMTranslateIcon size={menuIconSize} />}
              onClick={() => setSubView('translate')}
              divider="thin"
              isDark={isDark}
              rowHeight={rowHeight}
              menuFontSize={menuFontSize}
              dividerThin={dividerThin}
              dividerGrouped={dividerGrouped}
            />
            <ImMenuRow
              label={isId ? 'Lainnya...' : 'More...'}
              icon={<IMMoreCircleIcon size={menuIconSize} />}
              onClick={() => setSubView('more')}
              divider="none"
              isDark={isDark}
              rowHeight={rowHeight}
              menuFontSize={menuFontSize}
              dividerThin={dividerThin}
              dividerGrouped={dividerGrouped}
            />
          </div>
        ) : (
          <ImContextSubViews
            subView={subView}
            setSubView={setSubView}
            isDark={isDark}
            isId={isId}
            isOutgoing={isOutgoing}
            isGroupChat={isGroupChat}
            hasAnyReaction={hasAnyReaction}
            activeStickerPeek={activeStickerPeek}
            translateDraft={translateDraft}
            setTranslateDraft={setTranslateDraft}
            timeInput={timeInput}
            setTimeInput={setTimeInput}
            senderInput={senderInput}
            setSenderInput={setSenderInput}
            availableBelow={availableBelow}
            menuRadius={menuRadius}
            rowHeight={rowHeight}
            menuFontSize={menuFontSize}
            glassCardClass={glassCardClass}
            dividerThin={dividerThin}
            dividerGrouped={dividerGrouped}
            subHeaderBtnHover={subHeaderBtnHover}
            inputSurfaceClass={inputSurfaceClass}
            extraActions={extraActions}
            onPickStickerFile={() => stickerFileInputRef.current?.click()}
            onAttachSticker={onAttachSticker}
            onSelectReaction={onSelectReaction}
            onUpdateText={onUpdateText}
            onSaveTime={onSaveTime}
            onChangeSenderName={onChangeSenderName}
            onClearAllReactions={handleClearAllReactions}
            onClose={onClose}
          />
        )}
      </div>
    </div>
  );
};
