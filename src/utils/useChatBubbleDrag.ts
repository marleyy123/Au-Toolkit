import React, { useRef, useState } from 'react';

export interface DragBubbleOptions<T> {
  containerRef?: React.RefObject<HTMLElement | null>;
  getItemSide?: (item: T) => 'incoming' | 'outgoing' | 'system' | null;
  onDropWithSide?: (
    fromIndex: number,
    insertIndex: number,
    targetSide: 'incoming' | 'outgoing' | null,
    messages: T[]
  ) => void;
}

export interface DragBubbleState {
  dragIndex: number | null;
  dragOverIndex: number | null;
  dropPosition: 'before' | 'after' | null;
  dragTargetSide: 'incoming' | 'outgoing' | null;
  activeBubbleIndex: number | null;
  setActiveBubbleIndex: (idx: number | null) => void;
  handleDragStart: (index: number, e: React.DragEvent) => void;
  handleDragOver: (index: number, e: React.DragEvent) => void;
  handleDrop: (targetIndex: number, e: React.DragEvent) => void;
  handleContainerDragOver: (e: React.DragEvent) => void;
  handleContainerDrop: (e: React.DragEvent) => void;
  handleDragEnd: () => void;
  handleTouchStart: (index: number, e: React.TouchEvent) => void;
  handleTouchMove: (index: number, e: React.TouchEvent) => void;
  handleTouchEnd: () => void;
  getTouchSlideStyle: (index: number) => React.CSSProperties | undefined;
  getDropIndicatorClass: (index: number) => string;
}

const inferDefaultSide = (item: unknown): 'incoming' | 'outgoing' | 'system' | null => {
  if (!item || typeof item !== 'object') return null;
  const obj = item as Record<string, unknown>;
  const type = String(obj.type || '');
  if (
    type === 'date' ||
    type === 'date_divider' ||
    type === 'divider' ||
    type === 'unread_divider' ||
    type === 'system' ||
    type === 'timestamp'
  ) {
    return 'system';
  }
  const sender = obj.sender;
  if (sender === 'outgoing' || sender === 'me') return 'outgoing';
  if (sender === 'incoming' || sender === 'them') return 'incoming';
  if (sender === 'system') return 'system';
  return null;
};

/**
 * Reusable hook for direct Drag & Drop bubble reordering (up/down)
 * and horizontal side switching (left <-> right) on Live Preview,
 * supporting both desktop mouse HTML5 drag and mobile horizontal touch slide.
 */
export function useChatBubbleDrag<T>(
  messages: T[] | undefined,
  onReorder: (reordered: T[]) => void,
  options?: DragBubbleOptions<T>
): DragBubbleState {
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  const [dropPosition, setDropPosition] = useState<'before' | 'after' | null>(null);
  const [dragTargetSide, setDragTargetSide] = useState<'incoming' | 'outgoing' | null>(null);
  const [activeBubbleIndex, setActiveBubbleIndex] = useState<number | null>(null);
  const [touchSlide, setTouchSlide] = useState<{ index: number; offsetX: number } | null>(null);

  const dragStartPosRef = useRef<{ x: number; y: number } | null>(null);
  const lastDragPosRef = useRef<{ x: number; y: number } | null>(null);
  const dragCurrentSideRef = useRef<'incoming' | 'outgoing' | 'system' | null>(null);
  const touchGestureRef = useRef<{
    index: number;
    startX: number;
    startY: number;
    lockedVertical: boolean;
    activeHorizontal: boolean;
    targetSide: 'incoming' | 'outgoing' | null;
  } | null>(null);

  const computeTargetSide = (clientX: number): 'incoming' | 'outgoing' | null => {
    if (!options?.onDropWithSide) return null;
    if (dragCurrentSideRef.current === 'system') return null;

    const containerEl = options.containerRef?.current;
    const startX = dragStartPosRef.current?.x;
    const currentSide = dragCurrentSideRef.current;

    if (containerEl) {
      const cRect = containerEl.getBoundingClientRect();
      if (cRect.width > 0) {
        const relX = (clientX - cRect.left) / cRect.width;
        const relDx = startX !== undefined ? (clientX - startX) / cRect.width : 0;

        // Avoid flipping side on near-pure vertical drag
        if (Math.abs(relDx) <= 0.025) {
          return null;
        }

        if (
          currentSide !== 'incoming' &&
          (relDx < -0.065 || (relX < 0.45 && relDx < -0.03) || (relX < 0.34 && relDx < -0.025))
        ) {
          return 'incoming';
        }

        if (
          currentSide !== 'outgoing' &&
          (relDx > 0.065 || (relX > 0.55 && relDx > 0.03) || (relX > 0.66 && relDx > 0.025))
        ) {
          return 'outgoing';
        }

        return null;
      }
    }

    if (startX !== undefined) {
      const dx = clientX - startX;
      if (currentSide !== 'outgoing' && dx > 28) return 'outgoing';
      if (currentSide !== 'incoming' && dx < -28) return 'incoming';
    }
    return null;
  };

  const getEffectiveClientPos = (e: React.DragEvent): { x: number; y: number } => {
    if (e.clientX !== 0 || e.clientY !== 0) {
      return { x: e.clientX, y: e.clientY };
    }
    return lastDragPosRef.current ?? dragStartPosRef.current ?? { x: 0, y: 0 };
  };

  const handleDragStart = (index: number, e: React.DragEvent) => {
    setDragIndex(index);
    setActiveBubbleIndex(index);
    dragStartPosRef.current = { x: e.clientX, y: e.clientY };
    lastDragPosRef.current = { x: e.clientX, y: e.clientY };
    const item = messages?.[index];
    dragCurrentSideRef.current = options?.getItemSide
      ? options.getItemSide(item as T)
      : inferDefaultSide(item);
    setDragTargetSide(null);
    e.dataTransfer.effectAllowed = 'move';
    try {
      e.dataTransfer.setData('text/plain', String(index));
    } catch {
      // Ignore if dataTransfer is restricted
    }
  };

  const handleDragOver = (index: number, e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (e.clientX !== 0 || e.clientY !== 0) {
      lastDragPosRef.current = { x: e.clientX, y: e.clientY };
    }
    const pos = getEffectiveClientPos(e);
    const nextSide = computeTargetSide(pos.x);
    if (nextSide !== dragTargetSide) {
      setDragTargetSide(nextSide);
    }

    if (dragIndex === null || dragIndex === index) {
      if (dragOverIndex !== null) {
        setDragOverIndex(null);
        setDropPosition(null);
      }
      return;
    }

    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const midY = rect.top + rect.height / 2;
    const verticalPos: 'before' | 'after' = pos.y < midY ? 'before' : 'after';

    if (dragOverIndex !== index || dropPosition !== verticalPos) {
      setDragOverIndex(index);
      setDropPosition(verticalPos);
    }
  };

  const resolveFromIndex = (e: React.DragEvent): number | null => {
    if (dragIndex !== null) return dragIndex;
    try {
      const raw = e.dataTransfer.getData('text/plain');
      const parsed = parseInt(raw, 10);
      if (!isNaN(parsed)) return parsed;
    } catch {}
    return null;
  };

  const handleDrop = (targetIndex: number, e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const fromIdx = resolveFromIndex(e);
    if (
      fromIdx === null ||
      !messages ||
      fromIdx < 0 ||
      fromIdx >= messages.length ||
      targetIndex < 0 ||
      targetIndex >= messages.length
    ) {
      handleDragEnd();
      return;
    }

    const pos = getEffectiveClientPos(e);
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const midY = rect.top + rect.height / 2;
    const verticalPos: 'before' | 'after' = pos.y < midY ? 'before' : 'after';

    let insertIdx = verticalPos === 'after' ? targetIndex + 1 : targetIndex;
    if (fromIdx < insertIdx) {
      insertIdx -= 1;
    }
    insertIdx = Math.max(0, Math.min(messages.length - 1, insertIdx));

    const targetSide = computeTargetSide(pos.x) ?? dragTargetSide;

    if (options?.onDropWithSide) {
      options.onDropWithSide(fromIdx, insertIdx, targetSide, messages);
    } else if (insertIdx !== fromIdx) {
      const updated = [...messages];
      const [moved] = updated.splice(fromIdx, 1);
      updated.splice(insertIdx, 0, moved);
      onReorder(updated);
    }

    handleDragEnd();
  };

  const handleContainerDragOver = (e: React.DragEvent) => {
    if (dragIndex === null) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (e.clientX !== 0 || e.clientY !== 0) {
      lastDragPosRef.current = { x: e.clientX, y: e.clientY };
    }
    const pos = getEffectiveClientPos(e);
    const nextSide = computeTargetSide(pos.x);
    if (nextSide !== dragTargetSide) {
      setDragTargetSide(nextSide);
    }
  };

  const handleContainerDrop = (e: React.DragEvent) => {
    if (!options?.onDropWithSide || !messages) return;
    const fromIdx = resolveFromIndex(e);
    if (fromIdx === null || fromIdx < 0 || fromIdx >= messages.length) {
      handleDragEnd();
      return;
    }
    e.preventDefault();
    e.stopPropagation();

    const pos = getEffectiveClientPos(e);
    const targetSide = computeTargetSide(pos.x) ?? dragTargetSide;
    let insertIdx = fromIdx;

    // Also allow vertical placement when dropped into open scroll container space
    const containerEl = options.containerRef?.current;
    if (containerEl) {
      const rows = Array.from(
        containerEl.querySelectorAll('[data-chat-msg-idx]')
      ) as HTMLElement[];
      if (rows.length > 0) {
        let candidateInsert = messages.length - 1;
        for (const row of rows) {
          const rIdx = Number(row.getAttribute('data-chat-msg-idx'));
          if (isNaN(rIdx)) continue;
          const rRect = row.getBoundingClientRect();
          if (pos.y < rRect.top + rRect.height / 2) {
            candidateInsert = rIdx > fromIdx ? rIdx - 1 : rIdx;
            break;
          }
          candidateInsert = rIdx >= fromIdx ? rIdx : rIdx + 1;
        }
        const dyStart = dragStartPosRef.current ? Math.abs(pos.y - dragStartPosRef.current.y) : 0;
        if (dyStart > 28) {
          insertIdx = Math.max(0, Math.min(messages.length - 1, candidateInsert));
        }
      }
    }

    options.onDropWithSide(fromIdx, insertIdx, targetSide, messages);
    handleDragEnd();
  };

  const handleDragEnd = () => {
    setDragIndex(null);
    setDragOverIndex(null);
    setDropPosition(null);
    setDragTargetSide(null);
    dragStartPosRef.current = null;
    lastDragPosRef.current = null;
    dragCurrentSideRef.current = null;
  };

  const handleTouchStart = (index: number, e: React.TouchEvent) => {
    if (!options?.onDropWithSide || e.touches.length !== 1 || !messages) return;
    const item = messages[index];
    const side = options?.getItemSide ? options.getItemSide(item) : inferDefaultSide(item);
    if (side === 'system') return;

    const touch = e.touches[0];
    dragCurrentSideRef.current = side;
    touchGestureRef.current = {
      index,
      startX: touch.clientX,
      startY: touch.clientY,
      lockedVertical: false,
      activeHorizontal: false,
      targetSide: null,
    };
  };

  const handleTouchMove = (index: number, e: React.TouchEvent) => {
    const gesture = touchGestureRef.current;
    if (!gesture || gesture.index !== index || gesture.lockedVertical || e.touches.length !== 1) {
      return;
    }

    const touch = e.touches[0];
    const dx = touch.clientX - gesture.startX;
    const dy = touch.clientY - gesture.startY;

    if (!gesture.activeHorizontal) {
      if (Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) {
        gesture.lockedVertical = true;
        return;
      }
      if (Math.abs(dx) > 22 && Math.abs(dx) > Math.abs(dy) * 1.35) {
        gesture.activeHorizontal = true;
        setDragIndex(index);
      } else {
        return;
      }
    }

    const containerWidth = options?.containerRef?.current?.getBoundingClientRect().width || 380;
    const threshold = Math.max(20, containerWidth * 0.065);
    const currentSide = dragCurrentSideRef.current;
    let nextSide: 'incoming' | 'outgoing' | null = null;
    if (currentSide !== 'incoming' && dx < -threshold) {
      nextSide = 'incoming';
    } else if (currentSide !== 'outgoing' && dx > threshold) {
      nextSide = 'outgoing';
    }

    gesture.targetSide = nextSide;
    setDragTargetSide(nextSide);
    setTouchSlide({
      index,
      offsetX: Math.max(-56, Math.min(56, dx)),
    });
  };

  const handleTouchEnd = () => {
    const gesture = touchGestureRef.current;
    touchGestureRef.current = null;
    if (
      gesture &&
      gesture.activeHorizontal &&
      gesture.targetSide &&
      options?.onDropWithSide &&
      messages &&
      gesture.index >= 0 &&
      gesture.index < messages.length
    ) {
      options.onDropWithSide(gesture.index, gesture.index, gesture.targetSide, messages);
    }
    setTouchSlide(null);
    if (gesture?.activeHorizontal) {
      setDragIndex(null);
      setDragTargetSide(null);
      dragCurrentSideRef.current = null;
    }
  };

  const getTouchSlideStyle = (index: number): React.CSSProperties | undefined => {
    if (!touchSlide || touchSlide.index !== index) return undefined;
    return {
      transform: `translateX(${touchSlide.offsetX}px)`,
      transition: 'none',
    };
  };

  const getDropIndicatorClass = (index: number): string => {
    if (dragIndex === index) {
      if (dragTargetSide === 'incoming') {
        return 'opacity-75 scale-[0.985] border-l-4 border-l-purple-500 pl-1.5 bg-purple-500/5 rounded-lg transition-all';
      }
      if (dragTargetSide === 'outgoing') {
        return 'opacity-75 scale-[0.985] border-r-4 border-r-purple-500 pr-1.5 bg-purple-500/5 rounded-lg transition-all';
      }
      return 'opacity-45 scale-[0.98] transition-all';
    }
    if (dragOverIndex === index && dropPosition === 'before') {
      return 'border-t-2 border-t-purple-500 pt-1 transition-all';
    }
    if (dragOverIndex === index && dropPosition === 'after') {
      return 'border-b-2 border-b-purple-500 pb-1 transition-all';
    }
    return '';
  };

  return {
    dragIndex,
    dragOverIndex,
    dropPosition,
    dragTargetSide,
    activeBubbleIndex,
    setActiveBubbleIndex,
    handleDragStart,
    handleDragOver,
    handleDrop,
    handleContainerDragOver,
    handleContainerDrop,
    handleDragEnd,
    handleTouchStart,
    handleTouchMove,
    handleTouchEnd,
    getTouchSlideStyle,
    getDropIndicatorClass,
  };
}

