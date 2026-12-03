import React from 'react';
import { ChatBubbleAnchorRect } from '../ChatBubbleContextMenu';

export function computeChatMenuAnchor(
  bubbleEl: HTMLElement,
  containerEl: HTMLElement | null
): ChatBubbleAnchorRect {
  const bRect = bubbleEl.getBoundingClientRect();
  const cEl = containerEl || (bubbleEl.closest('#preview-target') as HTMLElement | null);
  const cRect = cEl
    ? cEl.getBoundingClientRect()
    : { top: 0, left: 0, width: 380, height: 475 };

  const layoutWidth = cEl?.offsetWidth || 380;
  const layoutHeight = cEl?.offsetHeight || 475;
  const scaleX = cRect.width > 0 && layoutWidth > 0 ? cRect.width / layoutWidth : 1;
  const scaleY = cRect.height > 0 && layoutHeight > 0 ? cRect.height / layoutHeight : 1;

  const top = (bRect.top - cRect.top) / scaleY;
  const bottom = (bRect.bottom - cRect.top) / scaleY;
  const left = (bRect.left - cRect.left) / scaleX;
  const right = (bRect.right - cRect.left) / scaleX;

  return {
    top,
    bottom,
    left,
    right,
    width: bRect.width / scaleX,
    height: bRect.height / scaleY,
    containerWidth: layoutWidth,
    containerHeight: layoutHeight,
  };
}

export const getCardSurfaceStyle = (
  bgColor?: string,
  bgStyle?: React.CSSProperties,
  fallbackBg?: string,
  textColor?: string
): React.CSSProperties => {
  const resolved: React.CSSProperties = { ...(bgStyle || {}) };
  if (bgColor && !bgStyle?.background && !bgStyle?.backgroundColor) {
    if (bgColor.includes('gradient')) {
      resolved.background = bgColor;
    } else {
      resolved.backgroundColor = bgColor;
    }
  }
  if (!resolved.background && !resolved.backgroundColor && fallbackBg) {
    if (fallbackBg.includes('gradient')) {
      resolved.background = fallbackBg;
    } else {
      resolved.backgroundColor = fallbackBg;
    }
  }
  if (textColor) {
    resolved.color = textColor;
  }
  return resolved;
};

