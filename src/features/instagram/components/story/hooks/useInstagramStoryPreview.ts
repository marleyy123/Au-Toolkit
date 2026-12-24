import React, { useRef, useState } from 'react';
import { InstagramStoryData } from '../../../../../types';

interface UseInstagramStoryPreviewParams {
  data: InstagramStoryData;
  onChange?: (updated: InstagramStoryData) => void;
  previewRef?: React.RefObject<HTMLDivElement | null>;
}

export function useInstagramStoryPreview({
  data,
  onChange,
  previewRef,
}: UseInstagramStoryPreviewParams) {
  const [isShift, setIsShift] = useState(false);
  const [is123, setIs123] = useState(false);

  const internalContainerRef = useRef<HTMLDivElement | null>(null);
  const setContainerRef = (el: HTMLDivElement | null) => {
    internalContainerRef.current = el;
    if (previewRef) {
      (previewRef as React.MutableRefObject<HTMLDivElement | null>).current = el;
    }
  };

  const activeDragTargetRef = useRef<'question' | 'music' | null>(null);
  const dragStartPosRef = useRef({
    startX: 0,
    startY: 0,
    initialPercentX: 50,
    initialPercentY: 50,
  });

  const currentReplyText = data?.replyMessageText ?? 'Send message...';

  const handleUpdateReplyText = (newVal: string) => {
    if (onChange) {
      onChange({
        ...data,
        replyMessageText: newVal,
      });
    }
  };

  const handleKeyPress = (char: string) => {
    let current = currentReplyText;
    if (current === 'Send message...') {
      current = '';
    }
    const charToInsert = isShift ? char.toUpperCase() : char.toLowerCase();
    const next = current + charToInsert;
    if (isShift) setIsShift(false);
    handleUpdateReplyText(next);
  };

  const handleBackspace = () => {
    const current = currentReplyText;
    if (current === 'Send message...' || current.length === 0) {
      handleUpdateReplyText('');
      return;
    }
    handleUpdateReplyText(current.slice(0, -1));
  };

  const handleSpace = () => {
    let current = currentReplyText;
    if (current === 'Send message...') {
      current = '';
    }
    handleUpdateReplyText(current + ' ');
  };

  const startCanvasDrag = (target: 'question' | 'music', e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    e.stopPropagation();
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
    activeDragTargetRef.current = target;
    dragStartPosRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      initialPercentX: target === 'music' ? (data?.musicPosX ?? 50) : (data?.questionBoxX ?? 50),
      initialPercentY: target === 'music' ? (data?.musicPosY ?? 72) : (data?.questionBoxY ?? 50),
    };
  };

  const handleStickerPointerDown = (e: React.PointerEvent<HTMLDivElement>) => startCanvasDrag('question', e);
  const handleMusicPointerDown = (e: React.PointerEvent<HTMLDivElement>) => startCanvasDrag('music', e);

  const handleStickerPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const target = activeDragTargetRef.current;
    if (!target || !onChange) return;
    const container = internalContainerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const deltaX = e.clientX - dragStartPosRef.current.startX;
    const deltaY = e.clientY - dragStartPosRef.current.startY;

    const deltaPercentX = (deltaX / rect.width) * 100;
    const deltaPercentY = (deltaY / rect.height) * 100;

    const newX = Math.round(Math.max(12, Math.min(88, dragStartPosRef.current.initialPercentX + deltaPercentX)));
    const newY = Math.round(Math.max(12, Math.min(88, dragStartPosRef.current.initialPercentY + deltaPercentY)));

    if (target === 'music') {
      onChange({ ...data, musicPosX: newX, musicPosY: newY });
    } else {
      onChange({ ...data, questionBoxX: newX, questionBoxY: newY });
    }
  };

  const handleStickerPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (activeDragTargetRef.current) {
      activeDragTargetRef.current = null;
      try {
        (e.currentTarget as HTMLElement).releasePointerCapture?.(e.pointerId);
      } catch {}
    }
  };

  return {
    isShift,
    setIsShift,
    is123,
    setIs123,
    setContainerRef,
    handleKeyPress,
    handleBackspace,
    handleSpace,
    handleStickerPointerDown,
    handleMusicPointerDown,
    handleStickerPointerMove,
    handleStickerPointerUp,
  };
}
