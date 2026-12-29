import { useMemo } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface ScrollRevealTitleProps {
  text: string;
  highlightText?: string;
  highlightClassName?: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  triggerOnMount?: boolean;
}

export function ScrollRevealTitle({
  text,
  highlightText,
  highlightClassName = 'text-[#901ED4]',
  as: Tag = 'h2',
  className = '',
  triggerOnMount = false,
}: ScrollRevealTitleProps) {
  const prefersReducedMotion = useReducedMotion();

  const segments = useMemo(() => {
    const primaryWords = text
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((word) => ({
        word,
        highlighted: false,
      }));
    const extraWords = highlightText
      ? highlightText
          .trim()
          .split(/\s+/)
          .filter(Boolean)
          .map((word) => ({
            word,
            highlighted: true,
          }))
      : [];
    return [...primaryWords, ...extraWords];
  }, [text, highlightText]);

  return (
    <Tag className={className}>
      {segments.map((item, idx) => (
        <span key={`${idx}-${item.word}`}>
          <span className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em]">
            {prefersReducedMotion ? (
              <span
                className={`inline-block ${
                  item.highlighted ? highlightClassName : ''
                }`}
              >
                {item.word}
              </span>
            ) : (
              <motion.span
                initial={{ y: '108%', opacity: 0 }}
                {...(triggerOnMount
                  ? { animate: { y: '0%', opacity: 1 } }
                  : {
                      whileInView: { y: '0%', opacity: 1 },
                      viewport: { once: true, amount: 0.2 },
                    })}
                transition={{
                  duration: 0.58,
                  delay: (triggerOnMount ? 0.05 : 0) + idx * 0.045,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`inline-block will-change-transform ${
                  item.highlighted ? highlightClassName : ''
                }`}
              >
                {item.word}
              </motion.span>
            )}
          </span>
          {idx < segments.length - 1 ? ' ' : null}
        </span>
      ))}
    </Tag>
  );
}
