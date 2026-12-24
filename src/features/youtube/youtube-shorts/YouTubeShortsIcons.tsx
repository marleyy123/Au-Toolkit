import React from 'react';

export const BackArrowIcon: React.FC = () => (
  <svg
    viewBox="0 0 24 24"
    className="w-[24px] h-[24px]"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.1"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M19 12H5" />
    <path d="M11 18l-6-6 6-6" />
  </svg>
);

export const SearchIcon: React.FC = () => (
  <svg
    viewBox="0 0 24 24"
    className="w-[22px] h-[22px]"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.1"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="11" cy="11" r="7" />
    <path d="M20 20l-3.6-3.6" />
  </svg>
);

export const MoreDotsHorizontalIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" className="w-[22px] h-[22px]" fill="currentColor">
    <circle cx="5.5" cy="12" r="1.75" />
    <circle cx="12" cy="12" r="1.75" />
    <circle cx="18.5" cy="12" r="1.75" />
  </svg>
);

export const ShortsHeartIcon: React.FC<{ active?: boolean; darkInk?: boolean }> = ({ active, darkInk }) => (
  <svg
    viewBox="0 0 24 24"
    className={`w-[27px] h-[27px] transition-colors ${
      active ? 'text-[#FF2950]' : darkInk ? 'text-[#0F0F0F]' : 'text-white'
    }`}
    fill={active ? 'currentColor' : 'none'}
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 20.5s-7.5-4.8-9.3-9.3C1.4 7.8 3.6 4.5 7.1 4.5c2 0 3.7 1.1 4.9 2.6 1.2-1.5 2.9-2.6 4.9-2.6 3.5 0 5.7 3.3 4.4 6.7C19.5 15.7 12 20.5 12 20.5z" />
  </svg>
);

export const ShortsCommentIcon: React.FC<{ darkInk?: boolean }> = ({ darkInk }) => (
  <svg
    viewBox="0 0 24 24"
    className={`w-[26px] h-[26px] ${darkInk ? 'text-[#0F0F0F]' : 'text-white'}`}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.95"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M4.5 5.2h15A2 2 0 0 1 21.5 7.2v9.6a2 2 0 0 1-2 2h-9.2L5.5 21.8v-3H4.5a2 2 0 0 1-2-2V7.2a2 2 0 0 1 2-2z" />
    <line x1="7.5" y1="10.2" x2="16.5" y2="10.2" />
    <line x1="7.5" y1="13.8" x2="13.5" y2="13.8" />
  </svg>
);

export const ShortsBookmarkIcon: React.FC<{ active?: boolean; darkInk?: boolean }> = ({ active, darkInk }) => (
  <svg
    viewBox="0 0 24 24"
    className={`w-[26px] h-[26px] ${darkInk ? 'text-[#0F0F0F]' : 'text-white'}`}
    fill={active ? 'currentColor' : 'none'}
    stroke="currentColor"
    strokeWidth="1.95"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M6.2 4.2h11.6a1.5 1.5 0 0 1 1.5 1.5v14.8l-7.3-4.6-7.3 4.6V5.7a1.5 1.5 0 0 1 1.5-1.5z" />
  </svg>
);

export const ShortsShareIcon: React.FC<{ darkInk?: boolean }> = ({ darkInk }) => (
  <svg
    viewBox="0 0 24 24"
    className={`w-[26px] h-[26px] ${darkInk ? 'text-[#0F0F0F]' : 'text-white'}`}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.95"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M14.5 4.8L21 10.6l-6.5 5.8v-3.5c-5.3 0-8.8 1.9-11 5.6 1-5.2 4.1-9.6 11-10.3V4.8z" />
  </svg>
);
