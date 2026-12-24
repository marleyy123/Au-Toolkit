import React from 'react';

export const AnalyticsIcon: React.FC = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z" />
  </svg>
);

export const EditIcon: React.FC = () => (
  <svg className="w-4 h-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
  </svg>
);

export const CommunityIcon: React.FC = () => (
  <svg className="w-4 h-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

export const GlobeIcon: React.FC<{ isDark?: boolean }> = ({ isDark = true }) => (
  <svg className={`w-3.5 h-3.5 ${isDark ? 'text-[#AAAAAA]' : 'text-[#606060]'} fill-current shrink-0`} viewBox="0 0 24 24">
    <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm7.93 9h-3.18a15.86 15.86 0 0 0-1.37-5.06A8.04 8.04 0 0 1 19.93 11zM12 4.07a14 14 0 0 1 1.76 4.93H10.24A14 14 0 0 1 12 4.07zm-4.38.87A15.86 15.86 0 0 0 6.25 10H3.07a8.04 8.04 0 0 1 4.55-5.06zM3.07 13h3.18a15.86 15.86 0 0 0 1.37 5.06A8.04 8.04 0 0 1 3.07 13zm7.17 6.93A14 14 0 0 1 10.24 15h3.52a14 14 0 0 1-1.76 4.93zm4.38-.87A15.86 15.86 0 0 0 16.75 14h3.18a8.04 8.04 0 0 1-4.55 5.06z" />
  </svg>
);

export const ThumbsUpIcon: React.FC = () => (
  <svg className="w-3.5 h-3.5 stroke-current fill-none shrink-0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
  </svg>
);

export const CommentIcon: React.FC = () => (
  <svg className="w-3.5 h-3.5 stroke-current fill-none shrink-0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </svg>
);

export const MoreVerticalIcon: React.FC<{ isDark?: boolean }> = ({ isDark = true }) => (
  <svg className={`w-4 h-4 fill-current ${isDark ? 'text-white/80' : 'text-neutral-600'}`} viewBox="0 0 24 24">
    <circle cx="12" cy="5" r="1.5" />
    <circle cx="12" cy="12" r="1.5" />
    <circle cx="12" cy="19" r="1.5" />
  </svg>
);

