import React from 'react';

interface ChatDragSideIndicatorProps {
  side?: 'left' | 'right' | 'incoming' | 'outgoing' | 'me' | 'them' | null;
  visible?: boolean;
  isDark?: boolean;
  [key: string]: any;
}

export const ChatDragSideIndicator: React.FC<ChatDragSideIndicatorProps> = ({
  side,
  visible,
}) => {
  if (!visible || !side) return null;
  const isLeft = side === 'left' || side === 'incoming' || side === 'them';
  return (
    <div
      data-html2canvas-ignore="true"
      className={`pointer-events-none fixed bottom-6 z-50 px-3 py-1.5 rounded-full bg-purple-600/90 text-white text-xs font-bold shadow-lg ${
        isLeft ? 'left-6' : 'right-6'
      }`}
    >
      {isLeft ? '← Left (Incoming)' : 'Right (Me) →'}
    </div>
  );
};
