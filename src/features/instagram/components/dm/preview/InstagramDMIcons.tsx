import React from 'react';
import { InstagramVerifiedBadge } from '../../shared/InstagramIcons';

export const ChevronLeftIcon = () => (
  <svg className="w-6 h-6 text-current" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 18l-6-6 6-6" />
  </svg>
);

// Solid (filled) phone icon per client specification
export const PhoneCallIcon = () => (
  <svg className="w-5 h-5 text-current fill-current" viewBox="0 0 24 24">
    <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 0 0-1.01.24l-1.57 1.97c-2.83-1.44-5.15-3.75-6.59-6.59l1.97-1.57c.27-.27.35-.65.24-1.01A11.36 11.36 0 0 1 8.5 4.31c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1 0 9.39 7.61 17 17 17 .55 0 1-.45 1-1v-3.5c0-.55-.45-1-.99-1.01z" />
  </svg>
);

export const VideoCamIcon = () => (
  <svg className="w-5.5 h-5.5 text-current" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="5" width="14" height="14" rx="3" />
    <path d="M22 8l-6 4 6 4V8z" />
  </svg>
);

export const CameraSolidIcon = ({ color }: { color?: string }) => (
  <svg className="w-5 h-5 fill-current" style={{ color: color || '#ffffff' }} viewBox="0 0 24 24">
    <path d="M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4z" />
    <path d="M9 2 7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z" />
  </svg>
);

export const SearchSolidIcon = ({ color }: { color?: string }) => (
  <svg className="w-[18px] h-[18px]" style={{ color: color || '#ffffff' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="10.5" cy="10.5" r="6.2" />
    <line x1="15.2" y1="15.2" x2="20.2" y2="20.2" />
  </svg>
);

export const SendPlaneSolidIcon = ({ color, bgColor }: { color?: string; bgColor?: string }) => (
  <svg className="w-[19.5px] h-[19.5px]" style={{ color: color || '#ffffff' }} viewBox="0 0 24 24" fill="none">
    <path d="M4.2 6.8C3.1 6.8 2.5 8.1 3.3 8.9L8.6 13.8L11.2 19.6C11.7 20.7 13.3 20.6 13.7 19.5L20.4 8.6C21 7.6 20.3 6.8 19.1 6.8H4.2Z" fill="currentColor" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M8.1 14.1L15.3 9.5" stroke={bgColor || '#262626'} strokeWidth="2.6" strokeLinecap="round" />
  </svg>
);

export const MicOutlineIcon = () => (
  <svg className="w-[22px] h-[22px] text-current" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="2.5" width="6" height="11.5" rx="3" />
    <path d="M5 10v1a7 7 0 0 0 14 0v-1" />
    <line x1="12" y1="18" x2="12" y2="21.5" />
    <line x1="8" y1="21.5" x2="16" y2="21.5" />
  </svg>
);

export const GalleryOutlineIcon = () => (
  <svg className="w-[22px] h-[22px] text-current" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="4.5" />
    <circle cx="8" cy="8.5" r="1.3" fill="currentColor" stroke="none" />
    <path d="M4.5 17L8 14L11.5 16.5L15.5 11.5L19.5 17" />
  </svg>
);

export const StickerOutlineIcon = () => (
  <svg className="w-[22px] h-[22px] text-current" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M7.5 3H16.5C18.9853 3 21 5.01472 21 7.5V13.5C21 13.8978 20.842 14.2794 20.5607 14.5607L14.5607 20.5607C14.2794 20.842 13.8978 21 13.5 21H7.5C5.01472 21 3 18.9853 3 16.5V7.5C3 5.01472 5.01472 3 7.5 3Z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M14 20.8V16.5C14 15.1193 15.1193 14 16.5 14H20.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="8.5" cy="9.5" r="1.25" fill="currentColor" />
    <circle cx="15.5" cy="9.5" r="1.25" fill="currentColor" />
    <path d="M8.5 13.5C9.2 15.2 11.2 16.2 13.2 15.7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);

export const PlusCircleOutlineIcon = () => (
  <svg className="w-[22px] h-[22px] text-current" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="9" />
    <line x1="12" y1="8" x2="12" y2="16" />
    <line x1="8" y1="12" x2="16" y2="12" />
  </svg>
);

export const VerifiedBadge = ({ type }: { type?: string }) => {
  if (!type || type === 'none') return null;
  return <InstagramVerifiedBadge className="w-3.5 h-3.5 inline-block ml-0.5 shrink-0" />;
};
