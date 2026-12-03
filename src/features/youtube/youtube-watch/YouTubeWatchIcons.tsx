import React from 'react';

export const MinimizeChevronIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="w-[20px] h-[20px]"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.1"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M6 9l6 6 6-6" />
  </svg>
);

export const AutoplayToggleIcon = ({ enabled }: { enabled: boolean }) => (
  <div
    className={`w-[34px] h-[18px] rounded-full p-[1.5px] flex items-center transition-colors ${
      enabled ? 'bg-white/35 justify-end' : 'bg-white/20 justify-start'
    }`}
  >
    <div className="w-[15px] h-[15px] rounded-full bg-white flex items-center justify-center shadow-xs">
      {enabled ? (
        <svg viewBox="0 0 24 24" className="w-[9px] h-[9px] text-[#0F0F0F] translate-x-[0.5px]" fill="currentColor">
          <path d="M7 5v14l11-7-11-7z" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" className="w-[8px] h-[8px] text-[#0F0F0F]" fill="currentColor">
          <path d="M7 5h3.5v14H7zm6.5 0H17v14h-3.5z" />
        </svg>
      )}
    </div>
  </div>
);

export const CastIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="w-[19px] h-[19px]"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.85"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M2 8V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6" />
    <path d="M2 12a9 9 0 0 1 8 8" />
    <path d="M2 16a5 5 0 0 1 4 4" />
    <line x1="2" y1="20" x2="2.01" y2="20" strokeWidth="2.5" />
  </svg>
);

export const CaptionsIcon = ({ active }: { active?: boolean }) => (
  <svg
    viewBox="0 0 24 24"
    className="w-[20px] h-[20px]"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect
      x="2.5"
      y="5"
      width="19"
      height="14"
      rx="2.5"
      fill={active ? 'currentColor' : 'none'}
      strokeOpacity={active ? 1 : 0.85}
    />
    <path
      d="M10.2 10.2a1.8 1.8 0 0 0-2.7 1.6v.4a1.8 1.8 0 0 0 2.7 1.6"
      stroke={active ? '#0F0F0F' : 'currentColor'}
      strokeWidth="1.7"
    />
    <path
      d="M16.5 10.2a1.8 1.8 0 0 0-2.7 1.6v.4a1.8 1.8 0 0 0 2.7 1.6"
      stroke={active ? '#0F0F0F' : 'currentColor'}
      strokeWidth="1.7"
    />
  </svg>
);

export const SettingsGearIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="w-[19px] h-[19px]"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.85"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

export const PrevTrackIcon = () => (
  <svg viewBox="0 0 24 24" className="w-[22px] h-[22px]" fill="currentColor">
    <path d="M6 6h2v12H6zm3.5 6l9 6V6z" />
  </svg>
);

export const NextTrackIcon = () => (
  <svg viewBox="0 0 24 24" className="w-[22px] h-[22px]" fill="currentColor">
    <path d="M5.5 18l9-6-9-6v12zM16 6v12h2V6h-2z" />
  </svg>
);

export const PlaySolidIcon = () => (
  <svg viewBox="0 0 24 24" className="w-[26px] h-[26px] translate-x-[1px]" fill="currentColor">
    <path d="M7.5 4.8v14.4l11.5-7.2-11.5-7.2z" />
  </svg>
);

export const PauseSolidIcon = () => (
  <svg viewBox="0 0 24 24" className="w-[26px] h-[26px]" fill="currentColor">
    <rect x="6.5" y="4.5" width="4" height="15" rx="1.6" />
    <rect x="13.5" y="4.5" width="4" height="15" rx="1.6" />
  </svg>
);

export const FullscreenDiagonalIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="w-[18px] h-[18px]"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.1"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 4h5v5" />
    <path d="M20 4l-6 6" />
    <path d="M9 20H4v-5" />
    <path d="M4 20l6-6" />
  </svg>
);

export const YouTubeLikeIcon = ({ active }: { active?: boolean }) => (
  <svg
    viewBox="0 0 24 24"
    className="w-[18px] h-[18px] shrink-0"
    fill={active ? 'currentColor' : 'none'}
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M7 10v11" />
    <path d="M15 5.88L14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a2.13 2.13 0 0 1 3 3.88z" />
  </svg>
);

export const YouTubeDislikeIcon = ({ active }: { active?: boolean }) => (
  <svg
    viewBox="0 0 24 24"
    className="w-[18px] h-[18px] shrink-0"
    fill={active ? 'currentColor' : 'none'}
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M17 14V3" />
    <path d="M9 18.12L10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a2.13 2.13 0 0 1-3-3.88z" />
  </svg>
);

export const MoreDotsHorizontalIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <circle cx="5" cy="12" r="1.75" />
    <circle cx="12" cy="12" r="1.75" />
    <circle cx="19" cy="12" r="1.75" />
  </svg>
);

export const MoreDotsVerticalIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <circle cx="12" cy="5" r="1.75" />
    <circle cx="12" cy="12" r="1.75" />
    <circle cx="12" cy="19" r="1.75" />
  </svg>
);

export const YouTubeShareIcon = () => (
  <svg className="w-4 h-4 fill-none stroke-current" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <path d="M15 5l5 5-5 5" />
    <path d="M20 10H9a5 5 0 0 0-5 5v4" />
  </svg>
);

export const YouTubeSparkleRemixIcon = () => (
  <svg className="w-4 h-4 fill-none stroke-current" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <path d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8L12 3z" />
    <path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15z" />
  </svg>
);
