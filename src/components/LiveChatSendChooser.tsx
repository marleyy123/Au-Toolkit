import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLanguage } from '../context/LanguageContext';
import { clamp, YouMeTimeFloatingBar } from './live-chat-chooser/YouMeTimeFloatingBar';
import { ArrowsChooserBar } from './live-chat-chooser/ArrowsChooserBar';

export type ChatSenderSide = 'you' | 'me';

interface LiveChatSendChooserProps {
  open?: boolean;
  isOpen?: boolean;
  onClose: () => void;
  onSendLeft?: () => void;
  onSendRight?: () => void;
  onSendNow?: () => void;
  onConfirm?: () => void;
  theme?: 'dark' | 'light';
  accentColor?: string;
  mode?: 'arrows' | 'you-me-time' | string;
  sender?: ChatSenderSide;
  activeSide?: 'incoming' | 'outgoing' | null;
  onChangeSender?: (side: ChatSenderSide) => void;
  onSelectSide?: (side: 'incoming' | 'outgoing') => void;
  time?: string;
  sendTime?: string;
  onChangeTime?: (time: string) => void;
  onChangeSendTime?: (time: string) => void;
  composerRef?: React.RefObject<HTMLElement | null>;
  isGroupChat?: boolean;
  groupMembers?: string[];
  activeSenderName?: string | null;
  onSelectGroupMember?: (memberName: string) => void;
}

export const LiveChatSendChooser: React.FC<LiveChatSendChooserProps> = ({
  open,
  isOpen,
  onClose,
  onSendLeft,
  onSendRight,
  onSendNow,
  theme = 'dark',
  accentColor = '#007AFF',
  mode = 'you-me-time',
  sender,
  activeSide,
  onChangeSender,
  onSelectSide,
  time,
  sendTime,
  onChangeTime,
  onChangeSendTime,
  composerRef,
  isGroupChat = false,
  groupMembers = [],
  activeSenderName = null,
  onSelectGroupMember,
}) => {
  const effectiveOpen = isOpen ?? open ?? false;
  const resolvedActiveSide: 'incoming' | 'outgoing' | null =
    activeSide !== undefined
      ? activeSide
      : sender === 'you'
        ? 'incoming'
        : sender === 'me'
          ? 'outgoing'
          : null;
  const resolvedTime = sendTime ?? time ?? '12.00';

  const handleSelectSide = (side: 'incoming' | 'outgoing') => {
    onSelectSide?.(side);
    onChangeSender?.(side === 'incoming' ? 'you' : 'me');
  };

  const handleChangeTime = (nextTime: string) => {
    onChangeSendTime?.(nextTime);
    onChangeTime?.(nextTime);
  };

  const handleSendLeft = () => {
    if (onSendLeft) {
      onSendLeft();
    } else {
      handleSelectSide('incoming');
      onSendNow?.();
    }
  };

  const handleSendRight = () => {
    if (onSendRight) {
      onSendRight();
    } else {
      handleSelectSide('outgoing');
      onSendNow?.();
    }
  };

  const { isId } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const anchorMarkerRef = useRef<HTMLSpanElement>(null);

  const [isMinimized, setIsMinimized] = useState(false);
  const [isMemberPickerOpen, setIsMemberPickerOpen] = useState(false);
  const [autoPos, setAutoPos] = useState<{ x: number; y: number } | null>(null);
  const [isAnchorVisible, setIsAnchorVisible] = useState(true);

  const prevOpenRef = useRef(effectiveOpen);

  const cleanedGroupMembers = React.useMemo(() => {
    const seen = new Set<string>();
    const list: string[] = [];
    (groupMembers || []).forEach((raw) => {
      const name = (raw || '').trim();
      if (!name) return;
      const low = name.toLowerCase();
      if (low === 'you' || low === 'me' || low === 'kamu' || low === 'saya' || low === 'aku') return;
      if (seen.has(low)) return;
      seen.add(low);
      list.push(name);
    });
    return list;
  }, [groupMembers]);

  useEffect(() => {
    if (effectiveOpen && !prevOpenRef.current) {
      setIsMinimized(false);
      setIsMemberPickerOpen(false);
      setIsAnchorVisible(true);
    }
    if (!effectiveOpen) {
      setIsMemberPickerOpen(false);
    }
    prevOpenRef.current = effectiveOpen;
  }, [effectiveOpen]);

  useEffect(() => {
    if (!isGroupChat) {
      setIsMemberPickerOpen(false);
    }
  }, [isGroupChat]);

  useEffect(() => {
    if (!effectiveOpen || mode === 'you-me-time') return;

    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node | null;
      if (!target) return;
      if (containerRef.current && containerRef.current.contains(target)) return;
      if (composerRef?.current && composerRef.current.contains(target)) return;
      onClose();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const timer = window.setTimeout(() => {
      document.addEventListener('mousedown', handlePointerDown);
      document.addEventListener('touchstart', handlePointerDown);
      document.addEventListener('keydown', handleKeyDown);
    }, 0);

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [effectiveOpen, mode, onClose, composerRef]);

  const computeAutoPosition = useCallback(() => {
    if (mode !== 'you-me-time' || !effectiveOpen) return;
    const anchorEl = composerRef?.current || anchorMarkerRef.current?.parentElement;
    if (!anchorEl) return;

    const aRect = anchorEl.getBoundingClientRect();
    const visible = aRect.width > 0 || aRect.height > 0;
    setIsAnchorVisible(visible);
    if (!visible) return;

    const floatingEl = containerRef.current;
    if (!floatingEl) return;

    const fRect = floatingEl.getBoundingClientRect();
    const fW = fRect.width || (isMinimized ? 44 : 164);
    const fH = fRect.height || (isMinimized ? 26 : 34);

    const nextX = clamp(aRect.left + (aRect.width - fW) / 2, 8, window.innerWidth - fW - 8);
    const nextY = clamp(aRect.top - fH - 6, 8, window.innerHeight - fH - 8);
    setAutoPos((prev) =>
      prev && Math.abs(prev.x - nextX) < 0.5 && Math.abs(prev.y - nextY) < 0.5
        ? prev
        : { x: nextX, y: nextY }
    );
  }, [mode, effectiveOpen, isMinimized, composerRef]);

  useLayoutEffect(() => {
    if (mode !== 'you-me-time' || !effectiveOpen) return;
    computeAutoPosition();
  }, [
    mode,
    effectiveOpen,
    isMinimized,
    isGroupChat,
    resolvedActiveSide,
    activeSenderName,
    cleanedGroupMembers.length,
    isAnchorVisible,
    computeAutoPosition,
  ]);

  useEffect(() => {
    if (mode !== 'you-me-time' || !effectiveOpen) return;

    const handleReposition = () => {
      computeAutoPosition();
    };

    const rafId = window.requestAnimationFrame(handleReposition);
    window.addEventListener('resize', handleReposition);
    window.addEventListener('scroll', handleReposition, true);

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(handleReposition);
      const anchorEl = composerRef?.current || anchorMarkerRef.current?.parentElement;
      if (anchorEl) observer.observe(anchorEl);
      if (containerRef.current) observer.observe(containerRef.current);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleReposition);
      window.removeEventListener('scroll', handleReposition, true);
      observer?.disconnect();
    };
  }, [mode, effectiveOpen, composerRef, computeAutoPosition]);

  if (!effectiveOpen) return null;

  const isDark = theme === 'dark';

  if (mode === 'you-me-time') {
    const floatingNode = isAnchorVisible ? (
      <YouMeTimeFloatingBar
        containerRef={containerRef}
        resolvedPos={autoPos}
        isDark={isDark}
        isId={isId}
        isMinimized={isMinimized}
        setIsMinimized={setIsMinimized}
        isGroupChat={isGroupChat}
        isMemberPickerOpen={isMemberPickerOpen}
        setIsMemberPickerOpen={setIsMemberPickerOpen}
        cleanedGroupMembers={cleanedGroupMembers}
        activeSide={resolvedActiveSide}
        activeSenderName={activeSenderName}
        sendTime={resolvedTime}
        onChangeSendTime={handleChangeTime}
        onSelectSide={(onSelectSide || onChangeSender) ? handleSelectSide : undefined}
        onSendLeft={handleSendLeft}
        onSendRight={handleSendRight}
        onSelectGroupMember={onSelectGroupMember}
      />
    ) : null;

    return (
      <>
        <span
          ref={anchorMarkerRef}
          data-html2canvas-ignore="true"
          data-export-ignore="true"
          className="hidden"
          aria-hidden="true"
        />
        {typeof document !== 'undefined' && floatingNode
          ? createPortal(floatingNode, document.body)
          : null}
      </>
    );
  }

  return (
    <ArrowsChooserBar
      containerRef={containerRef}
      isDark={isDark}
      isId={isId}
      accentColor={accentColor}
      onSendLeft={handleSendLeft}
      onSendRight={handleSendRight}
    />
  );
};
