import React from 'react';
export { InstagramVerifiedBadge } from '../features/instagram/components/shared/InstagramIcons';

export const TikTokVerifiedBadge: React.FC<{ className?: string }> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg viewBox="0 0 24 24" className={`${className} inline-block shrink-0`} fill="none">
    <circle cx="12" cy="12" r="10" fill="#20D5EC" />
    <path
      d="M8.5 12.2l2.3 2.3 4.8-4.8"
      stroke="#FFFFFF"
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
