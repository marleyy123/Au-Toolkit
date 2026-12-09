import React from 'react';

export const FlipCameraIcon: React.FC<{ maskId: string }> = ({ maskId }) => (
  <svg viewBox="0 0 24 24" className="w-[23px] h-[23px]" fill="none">
    <mask id={maskId}>
      <rect x="0" y="0" width="24" height="24" fill="white" />
      <path
        d="M9.3 11.2a3.3 3.3 0 0 1 5.1-1.3"
        stroke="black"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
      <path d="M15.1 8.4v2.3h-2.3" fill="black" />
      <path
        d="M14.7 14.3a3.3 3.3 0 0 1-5.1 1.3"
        stroke="black"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
      <path d="M8.9 17.1v-2.3h2.3" fill="black" />
    </mask>
    <path
      mask={`url(#${maskId})`}
      fill="currentColor"
      d="M9.2 4.5L7.6 6.5H4.5C3.1 6.5 2 7.6 2 9v9.5C2 19.9 3.1 21 4.5 21h15c1.4 0 2.5-1.1 2.5-2.5V9c0-1.4-1.1-2.5-2.5-2.5h-3.1l-1.6-2H9.2z"
    />
  </svg>
);

export const EffectsWandIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" className="w-[22px] h-[22px]" fill="currentColor">
    <path d="M9.5 2.5l1.1 2.9 2.9 1.1-2.9 1.1-1.1 2.9-1.1-2.9-2.9-1.1 2.9-1.1 1.1-2.9zm8.5 7l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2zM11.6 10.2a1.3 1.3 0 0 1 1.84 0l7.36 7.36a1.3 1.3 0 0 1-1.84 1.84l-7.36-7.36a1.3 1.3 0 0 1 0-1.84z" />
  </svg>
);

export const MoreDotsIcon: React.FC = () => (
  <svg className="w-[28px] h-[28px]" viewBox="0 0 24 24" fill="currentColor">
    <circle cx="5.5" cy="12" r="2.05" />
    <circle cx="12" cy="12" r="2.05" />
    <circle cx="18.5" cy="12" r="2.05" />
  </svg>
);

export const VideoCamOnIcon: React.FC = () => (
  <svg className="w-[28px] h-[28px]" viewBox="0 0 24 24" fill="currentColor">
    <rect x="2.5" y="6.2" width="13.5" height="11.6" rx="2.8" />
    <path d="M16.9 9.5L20.6 7.1C21.3 6.6 22.2 7.1 22.2 8V16C22.2 16.9 21.3 17.4 20.6 16.9L16.9 14.5V9.5Z" />
  </svg>
);

export const VideoCamOffIcon: React.FC<{ maskId: string }> = ({ maskId }) => (
  <svg className="w-[28px] h-[28px]" viewBox="0 0 24 24" fill="none">
    <mask id={maskId}>
      <rect x="0" y="0" width="24" height="24" fill="white" />
      <line x1="3.5" y1="3.5" x2="20.5" y2="20.5" stroke="black" strokeWidth="3.6" strokeLinecap="round" />
    </mask>
    <g mask={`url(#${maskId})`} fill="currentColor">
      <rect x="2.5" y="6.2" width="13.5" height="11.6" rx="2.8" />
      <path d="M16.9 9.5L20.6 7.1C21.3 6.6 22.2 7.1 22.2 8V16C22.2 16.9 21.3 17.4 20.6 16.9L16.9 14.5V9.5Z" />
    </g>
    <line x1="3.8" y1="3.8" x2="20.2" y2="20.2" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

export const SpeakerIcon: React.FC = () => (
  <svg className="w-[28px] h-[28px]" viewBox="0 0 24 24" fill="currentColor">
    <path d="M3.5 9.5H6.8L12 5.2C12.6 4.7 13.5 5.1 13.5 5.9V18.1C13.5 18.9 12.6 19.3 12 18.8L6.8 14.5H3.5C2.7 14.5 2 13.8 2 13V11C2 10.2 2.7 9.5 3.5 9.5Z" />
    <path
      d="M16.4 9.2C17.8 10.6 17.8 13.4 16.4 14.8"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <path
      d="M19.5 6.5C21.9 9 21.9 15 19.5 17.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
  </svg>
);

export const MicMutedIcon: React.FC<{ maskId: string }> = ({ maskId }) => (
  <svg className="w-[27px] h-[27px]" viewBox="0 0 24 24" fill="none">
    <mask id={maskId}>
      <rect x="0" y="0" width="24" height="24" fill="white" />
      <line x1="4" y1="4" x2="20" y2="20" stroke="black" strokeWidth="3.6" strokeLinecap="round" />
    </mask>
    <g mask={`url(#${maskId})`} fill="currentColor">
      <rect x="8.8" y="2.5" width="6.4" height="10.8" rx="3.2" />
      <path d="M5.5 10.2a1 1 0 0 1 2 0v1a4.5 4.5 0 0 0 9 0v-1a1 1 0 1 1 2 0v1a6.51 6.51 0 0 1-5.5 6.42V20h2.2a1 1 0 1 1 0 2H8.8a1 1 0 1 1 0-2H11v-2.38A6.51 6.51 0 0 1 5.5 11.2v-1z" />
    </g>
    <line x1="4" y1="4" x2="20" y2="20" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

export const MicOnIcon: React.FC = () => (
  <svg className="w-[27px] h-[27px]" viewBox="0 0 24 24" fill="currentColor">
    <rect x="8.8" y="2.5" width="6.4" height="10.8" rx="3.2" />
    <path d="M5.5 10.2a1 1 0 0 1 2 0v1a4.5 4.5 0 0 0 9 0v-1a1 1 0 1 1 2 0v1a6.51 6.51 0 0 1-5.5 6.42V20h2.2a1 1 0 1 1 0 2H8.8a1 1 0 1 1 0-2H11v-2.38A6.51 6.51 0 0 1 5.5 11.2v-1z" />
  </svg>
);

export const HangupIcon: React.FC = () => (
  <svg className="w-[28px] h-[28px]" viewBox="0 0 24 24" fill="currentColor">
    <path d="M2.2 11.8c.5-.7 1.3-1.4 2.2-1.9 4.6-2.6 10.6-2.6 15.2 0 .9.5 1.7 1.2 2.2 1.9.5.7.4 1.7-.2 2.3l-1.5 1.6c-.6.6-1.5.7-2.2.2l-2.1-1.5c-.4-.3-.6-.8-.6-1.3v-.4c-1.8-.4-3.6-.4-5.4 0v.4c0 .5-.2 1-.6 1.3l-2.1 1.5c-.7.5-1.6.4-2.2-.2L3 14.1c-.6-.6-.7-1.6-.2-2.3z" />
  </svg>
);
