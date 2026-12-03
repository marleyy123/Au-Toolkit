import { useEffect, useRef } from 'react';

export function useChatAutoScroll<T = any>(
  scrollRef: React.RefObject<HTMLDivElement | null>,
  deps: T,
  position: 'top' | 'center' | 'bottom' | string = 'bottom',
  options: boolean | { editingId?: string; isDisabled?: boolean } = true
) {
  const prevCountRef = useRef<number | null>(null);
  const enabled = typeof options === 'boolean' ? options : !options?.isDisabled;

  useEffect(() => {
    if (!enabled) return;
    const el = scrollRef.current;
    if (!el) return;
    const count = Array.isArray(deps) ? deps.length : 0;
    if (prevCountRef.current === null || count > prevCountRef.current) {
      if (position === 'top') {
        el.scrollTop = 0;
      } else if (position === 'center') {
        el.scrollTop = Math.max(0, (el.scrollHeight - el.clientHeight) / 2);
      } else {
        el.scrollTop = el.scrollHeight;
      }
    }
    prevCountRef.current = count;
  }, [scrollRef, deps, position]);
}
