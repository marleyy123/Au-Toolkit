import React from 'react';

interface NewFeatureBadgeProps {
  active?: boolean;
  compact?: boolean;
  className?: string;
  label?: string;
}

export const NewFeatureBadge: React.FC<NewFeatureBadgeProps> = ({
  active = false,
  compact = false,
  className = '',
  label = 'NEW',
}) => (
  <span
    className={`inline-flex items-center justify-center rounded-full font-extrabold uppercase tracking-wider leading-none select-none shrink-0 ${
      compact ? 'px-1.5 py-[2px] text-[8.5px]' : 'px-1.5 py-[2.5px] text-[9px]'
    } ${
      active
        ? 'bg-white/25 text-white ring-1 ring-inset ring-white/35'
        : 'bg-gradient-to-r from-fuchsia-500 to-rose-500 text-white shadow-2xs'
    } ${className}`}
  >
    {label}
  </span>
);

interface NewFeatureDotProps {
  active?: boolean;
  title?: string;
  className?: string;
}

export const NewFeatureDot: React.FC<NewFeatureDotProps> = ({
  active = false,
  title,
  className = '',
}) => (
  <span
    className={`relative inline-flex h-2 w-2 shrink-0 ${className}`}
    title={title}
    aria-hidden="true"
  >
    <span
      className={`motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
        active ? 'bg-white' : 'bg-fuchsia-400'
      }`}
    />
    <span
      className={`relative inline-flex h-2 w-2 rounded-full ${
        active ? 'bg-white' : 'bg-gradient-to-r from-fuchsia-500 to-rose-500'
      }`}
    />
  </span>
);
