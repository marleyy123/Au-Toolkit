import React from 'react';
import { ChatAddItemType } from './ChatAddSheetTypes';

export interface ChatAddTileItem {
  id: ChatAddItemType;
  label: string;
  bg: string;
  Icon: React.FC<{ className?: string }>;
}

export const renderSheetTileIcon = (
  id: ChatAddItemType,
  bg: string,
  FallbackIcon: React.FC<{ className?: string }>
) => {
  if (id === 'view_once') {
    return (
      <span className="w-5 h-5 rounded-full border-2 border-dashed border-white flex items-center justify-center text-[10px] font-bold">
        1
      </span>
    );
  }
  if (id === 'call') {
    return (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <path
          d="M17.8 14.5l-2.1-.25a1.6 1.6 0 0 0-1.32.46l-1.48 1.48a12.1 12.1 0 0 1-5.3-5.3l1.48-1.48c.35-.35.52-.83.46-1.32l-.25-2.1A1.6 1.6 0 0 0 7.7 4.4H5.5A1.6 1.6 0 0 0 3.9 6.1 15.2 15.2 0 0 0 17.9 20.1a1.6 1.6 0 0 0 1.7-1.6v-2.2a1.6 1.6 0 0 0-1.8-1.8z"
          transform="matrix(1.12 0 0 1.12 -1.2 -1.2)"
          fill="#FFFFFF"
        />
        <path
          d="M13.5 9.5L19 4M19 4H15M19 4V8"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (id === 'missed_call') {
    return (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <path
          d="M17.8 14.5l-2.1-.25a1.6 1.6 0 0 0-1.32.46l-1.48 1.48a12.1 12.1 0 0 1-5.3-5.3l1.48-1.48c.35-.35.52-.83.46-1.32l-.25-2.1A1.6 1.6 0 0 0 7.7 4.4H5.5A1.6 1.6 0 0 0 3.9 6.1 15.2 15.2 0 0 0 17.9 20.1a1.6 1.6 0 0 0 1.7-1.6v-2.2a1.6 1.6 0 0 0-1.8-1.8z"
          transform="matrix(1.12 0 0 1.12 -1.2 -1.2)"
          fill="#FFFFFF"
        />
        <path
          d="M19 4L13.5 9.5M13.5 9.5H17.5M13.5 9.5V5.5"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (id === 'video_call') {
    return (
      <svg viewBox="0 0 24 24" className="w-5.5 h-5.5" fill="none">
        <rect x="1.5" y="5.5" width="14" height="13" rx="2.5" fill="#FFFFFF" />
        <path
          d="M16 9.8L21.5 6.2C22.2 5.7 23 6.2 23 7.1V16.9C23 17.8 22.2 18.3 21.5 17.8L16 14.2V9.8Z"
          fill="#FFFFFF"
        />
        <path
          d="M6 14L11 9M11 9H7.2M11 9V12.8"
          stroke={bg}
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (id === 'missed_video_call') {
    return (
      <svg viewBox="0 0 24 24" className="w-5.5 h-5.5" fill="none">
        <rect x="1.5" y="5.5" width="14" height="13" rx="2.5" fill="#FFFFFF" />
        <path
          d="M16 9.8L21.5 6.2C22.2 5.7 23 6.2 23 7.1V16.9C23 17.8 22.2 18.3 21.5 17.8L16 14.2V9.8Z"
          fill="#FFFFFF"
        />
        <path
          d="M11 9L6 14M6 14H9.8M6 14V10.2"
          stroke={bg}
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return <FallbackIcon className="w-4.5 h-4.5 stroke-[2]" />;
};
