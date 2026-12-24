import React, { useId } from 'react';

export const IMReplyIcon: React.FC<{ size: number }> = ({ size }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M9.5 7.5L4.5 12L9.5 16.5" />
    <path d="M4.5 12H14.5C17.8137 12 20 14.1863 20 17.5V18" />
  </svg>
);

export const IMAddStickerIcon: React.FC<{ size: number }> = ({ size }) => {
  const uid = useId();
  const plusMaskId = `im-sticker-plus-${uid}`;
  const peelMaskId = `im-sticker-body-${uid}`;
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <defs>
        <mask id={plusMaskId} maskUnits="userSpaceOnUse">
          <rect x="0" y="0" width="24" height="24" fill="white" />
          <path d="M6.8 14.1V18.3M4.7 16.2H8.9" stroke="black" strokeWidth="1.75" strokeLinecap="round" />
        </mask>
        <mask id={peelMaskId} maskUnits="userSpaceOnUse">
          <rect x="0" y="0" width="24" height="24" fill="white" />
          <circle cx="6.8" cy="16.2" r="5.3" fill="black" />
        </mask>
      </defs>
      <g mask={`url(#${peelMaskId})`}>
        <path d="M12.8 4.2A7.7 7.7 0 1 0 20.5 11.9C20.5 10.6 20.2 9.4 19.6 8.3" />
        <path d="M12.8 4.2C15.8 4.2 18.6 6.1 19.9 8.7" />
        <path d="M12.8 4.2C12.8 8.3 15.8 11.5 20.4 11.9" />
      </g>
      <circle
        cx="6.8"
        cy="16.2"
        r="4.2"
        fill="currentColor"
        stroke="none"
        mask={`url(#${plusMaskId})`}
      />
    </svg>
  );
};

export const IMCopyIcon: React.FC<{ size: number }> = ({ size }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="9" y="8" width="10.5" height="12" rx="2.2" />
    <path d="M6.5 15.5H6A2.2 2.2 0 0 1 3.8 13.3V5.8A2.2 2.2 0 0 1 6 3.6H13.5A2.2 2.2 0 0 1 15.7 5.8V6.4" />
  </svg>
);

export const IMTranslateIcon: React.FC<{ size: number }> = ({ size }) => {
  const uid = useId();
  const topBubbleMaskId = `im-tr-top-${uid}`;
  const bottomBubbleMaskId = `im-tr-bot-${uid}`;
  const bottomBubblePath =
    'M12.2 9.8H18.9C20 9.8 20.9 10.7 20.9 11.8V15.9C20.8 17.1 21.1 18.1 21.8 19.1C20.5 19.1 19.1 18.7 18.1 18.1H12.2C11.1 18.1 10.2 17.2 10.2 16.1V11.8C10.2 10.7 11.1 9.8 12.2 9.8Z';
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <defs>
        <mask id={topBubbleMaskId} maskUnits="userSpaceOnUse">
          <rect x="0" y="0" width="24" height="24" fill="white" />
          <path d={bottomBubblePath} fill="black" stroke="black" strokeWidth="2.1" />
        </mask>
        <mask id={bottomBubbleMaskId} maskUnits="userSpaceOnUse">
          <rect x="0" y="0" width="24" height="24" fill="white" />
          <path d="M15.6 11.2V12.4" stroke="black" strokeWidth="1.45" strokeLinecap="round" />
          <path d="M12.9 12.4H18.3" stroke="black" strokeWidth="1.45" strokeLinecap="round" />
          <path
            d="M17.2 12.4C16.7 14.5 15.2 15.9 13.3 16.6"
            stroke="black"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M14.1 13.3C14.9 14.8 16.2 15.9 17.9 16.6"
            stroke="black"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </mask>
      </defs>

      <g mask={`url(#${topBubbleMaskId})`}>
        <path d="M5.1 3.3H11.9C13 3.3 13.9 4.2 13.9 5.3V9.9C13.9 11 13 11.9 11.9 11.9H6.2C5.1 12.6 3.7 13.1 2.4 13.1C3.1 12.1 3.4 11.1 3.2 9.9V5.3C3.2 4.2 4.1 3.3 5.1 3.3Z" />
        <path d="M6.4 9.7L8.55 5.1L10.7 9.7" strokeWidth="1.45" />
        <path d="M7.1 8.4H10.0" strokeWidth="1.4" />
      </g>

      <path
        d={bottomBubblePath}
        fill="currentColor"
        stroke="none"
        mask={`url(#${bottomBubbleMaskId})`}
      />
    </svg>
  );
};

export const IMMoreCircleIcon: React.FC<{ size: number }> = ({ size }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="9" />
    <circle cx="8.5" cy="12" r="0.9" fill="currentColor" stroke="none" />
    <circle cx="12" cy="12" r="0.9" fill="currentColor" stroke="none" />
    <circle cx="15.5" cy="12" r="0.9" fill="currentColor" stroke="none" />
  </svg>
);
