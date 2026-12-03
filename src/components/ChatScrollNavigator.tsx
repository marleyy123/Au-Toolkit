import React from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface ChatScrollNavigatorProps {
  scrollRef?: React.RefObject<HTMLDivElement | null>;
  isDark?: boolean;
  onScrollTop?: () => void;
  onScrollBottom?: () => void;
  [key: string]: any;
}

export const ChatScrollNavigator: React.FC<ChatScrollNavigatorProps> = ({
  scrollRef,
  isDark = false,
  onScrollTop,
  onScrollBottom,
}) => {
  const handleTop = () => {
    if (onScrollTop) return onScrollTop();
    scrollRef?.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const handleBottom = () => {
    if (onScrollBottom) return onScrollBottom();
    if (scrollRef?.current) {
      scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
    }
  };
  return (
    <div
      data-html2canvas-ignore="true"
      className="absolute right-2 bottom-16 z-30 flex flex-col gap-1 opacity-0 hover:opacity-100 focus-within:opacity-100 transition-opacity"
    >
      <button
        type="button"
        onClick={handleTop}
        className={`w-6 h-6 rounded-full flex items-center justify-center shadow border cursor-pointer ${
          isDark ? 'bg-neutral-800/90 border-white/15 text-white' : 'bg-white/90 border-neutral-200 text-neutral-700'
        }`}
        title="Scroll to top"
      >
        <ChevronUp className="w-3.5 h-3.5" />
      </button>
      <button
        type="button"
        onClick={handleBottom}
        className={`w-6 h-6 rounded-full flex items-center justify-center shadow border cursor-pointer ${
          isDark ? 'bg-neutral-800/90 border-white/15 text-white' : 'bg-white/90 border-neutral-200 text-neutral-700'
        }`}
        title="Scroll to bottom"
      >
        <ChevronDown className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
