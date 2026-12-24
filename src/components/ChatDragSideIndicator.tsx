import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface ChatDragSideIndicatorProps {
  side?: 'left' | 'right' | 'incoming' | 'outgoing' | 'me' | 'them' | null;
  visible?: boolean;
  isId?: boolean;
  isDark?: boolean;
  [key: string]: any;
}

export const ChatDragSideIndicator: React.FC<ChatDragSideIndicatorProps> = ({
  side,
  visible,
  isId,
}) => {
  const { isId: ctxIsId } = useLanguage();
  if (visible === false || !side) return null;

  const effectiveIsId = isId ?? ctxIsId;
  const isOutgoing = side === 'outgoing' || side === 'right' || side === 'me';
  const label = effectiveIsId
    ? isOutgoing
      ? 'Pindah ke Kanan'
      : 'Pindah ke Kiri'
    : isOutgoing
      ? 'Move to Right'
      : 'Move to Left';

  return (
    <div
      data-html2canvas-ignore="true"
      data-export-ignore="true"
      className={`pointer-events-none sticky top-2 z-40 flex w-full px-2 h-0 overflow-visible print:hidden ${
        isOutgoing ? 'justify-end' : 'justify-start'
      }`}
    >
      <div className="h-6 px-2.5 rounded-full bg-purple-600/95 text-white text-[10.5px] font-semibold shadow-md backdrop-blur-xs inline-flex items-center gap-1 whitespace-nowrap">
        {!isOutgoing && <ArrowLeft className="w-3 h-3 stroke-[2.5]" />}
        <span>{label}</span>
        {isOutgoing && <ArrowRight className="w-3 h-3 stroke-[2.5]" />}
      </div>
    </div>
  );
};
