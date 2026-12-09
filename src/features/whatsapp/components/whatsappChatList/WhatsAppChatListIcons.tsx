import React from 'react';
import { Check, CheckCheck, Users } from 'lucide-react';

export const FilledCameraIcon: React.FC<{ className?: string }> = ({
  className = 'w-[19px] h-[19px]',
}) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M9.17 4.25A2 2 0 0 1 10.67 3.5h2.66a2 2 0 0 1 1.5.75L16.1 5.75H19a3 3 0 0 1 3 3v8.5a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3v-8.5a3 3 0 0 1 3-3h2.9l1.27-1.5ZM18.35 7.85a0.85 0.85 0 1 0 0 1.7 0.85 0.85 0 0 0 0-1.7ZM12 9.25a3.75 3.75 0 1 0 0 7.5 3.75 3.75 0 0 0 0-7.5Zm0 1a2.75 2.75 0 1 0 0 5.5 2.75 2.75 0 0 0 0-5.5Z"
    />
  </svg>
);

export const FilledBellOffIcon: React.FC<{
  className?: string;
  style?: React.CSSProperties;
}> = ({ className = 'w-[15px] h-[15px]', style }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} style={style}>
    <path d="M12 2.5a1.25 1.25 0 0 1 1.25 1.25v.38c3.12.58 5.25 3.22 5.25 6.37v4.3l1.35 1.55a.75.75 0 0 1-.12 1.13L7.85 5.6A6.45 6.45 0 0 1 10.75 4.13v-.38A1.25 1.25 0 0 1 12 2.5Z" />
    <path d="M5.85 8.45c-.22.64-.35 1.33-.35 2.05v4.3l-1.35 1.55A.75.75 0 0 0 4.72 17.6H15L5.85 8.45Z" />
    <path d="M10 18.8a2 2 0 0 0 4 0h-4Z" />
    <line
      x1="3.4"
      y1="3.4"
      x2="20.6"
      y2="20.6"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

export const WhatsAppUpdatesIcon: React.FC<{
  className?: string;
  style?: React.CSSProperties;
  isActive?: boolean;
}> = ({ className = 'w-[21px] h-[21px]', style, isActive }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={isActive ? '2.1' : '1.85'}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    style={style}
  >
    <path d="M5.2 16.3L3.7 19.6Q3.5 20.2 4.1 20.0L7.4 18.6" />
    <path d="M9.8 19.7A8.2 8.2 0 0 0 13.7 19.8" />
    <path d="M16.1 18.9A8.2 8.2 0 0 0 18.9 16.1" />
    <path d="M19.8 13.7A8.2 8.2 0 0 0 19.8 9.8" />
    <path d="M18.9 7.5A8.2 8.2 0 0 0 16.1 4.7" />
    <path d="M13.7 3.8A8.2 8.2 0 0 0 9.8 3.8" />
    <path d="M7.5 4.7A8.2 8.2 0 0 0 4.7 7.5" />
    <path d="M3.8 9.8A8.2 8.2 0 0 0 3.8 13.7" />
  </svg>
);

export const WhatsAppCommunitiesIcon: React.FC<{
  className?: string;
  style?: React.CSSProperties;
  isActive?: boolean;
}> = ({ className = 'w-[22px] h-[22px]', style, isActive }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={isActive ? '2' : '1.8'}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    style={style}
  >
    <circle cx="12" cy="8.2" r="2.5" />
    <path d="M7.3 19.6c0-2.65 2.1-4.4 4.7-4.4s4.7 1.75 4.7 4.4" />
    <circle cx="5.9" cy="9.7" r="1.95" />
    <path d="M2.2 18.9c0-2.1 1.55-3.55 3.7-3.55.58 0 1.12.12 1.6.32" />
    <circle cx="18.1" cy="9.7" r="1.95" />
    <path d="M21.8 18.9c0-2.1-1.55-3.55-3.7-3.55-.58 0-1.12.12-1.6.32" />
  </svg>
);

export const WhatsAppTicks: React.FC<{
  status?: 'none' | 'sent' | 'delivered' | 'read';
  isIncoming?: boolean;
  mutedColor: string;
}> = ({ status, isIncoming, mutedColor }) => {
  if (isIncoming || !status || status === 'none') return null;
  if (status === 'sent') {
    return (
      <Check
        className="w-[15px] h-[15px] shrink-0 stroke-[2.1]"
        style={{ color: mutedColor }}
      />
    );
  }
  if (status === 'delivered') {
    return (
      <CheckCheck
        className="w-[16px] h-[16px] shrink-0 stroke-[2.1]"
        style={{ color: mutedColor }}
      />
    );
  }
  return <CheckCheck className="w-[16px] h-[16px] text-[#53BDEB] shrink-0 stroke-[2.1]" />;
};

export const DefaultChatAvatar: React.FC<{
  avatar?: string;
  name: string;
  isGroup?: boolean;
  isLightPalette: boolean;
  hasStatus?: boolean;
  statusCount?: number;
}> = ({ avatar, name, isGroup, isLightPalette, hasStatus, statusCount }) => {
  const circleBg = isLightPalette ? '#DFE5E7' : '#3B4A54';
  const figureColor = isLightPalette ? '#FFFFFF' : '#8696A0';
  const count = Math.max(1, Math.min(20, statusCount || 1));

  const renderInnerAvatar = (sizeClass: string) => {
    if (avatar && avatar.trim() !== '') {
      return (
        <div className={`${sizeClass} rounded-full overflow-hidden shrink-0 bg-[#2A3942]`}>
          <img
            src={avatar}
            alt={name}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
            crossOrigin="anonymous"
          />
        </div>
      );
    }

    return (
      <div
        className={`${sizeClass} rounded-full overflow-hidden shrink-0 flex items-center justify-center`}
        style={{ backgroundColor: circleBg, color: figureColor }}
      >
        {isGroup ? (
          <Users className="w-[22px] h-[22px]" fill="currentColor" stroke="currentColor" />
        ) : (
          <svg viewBox="0 0 212 212" className="w-full h-full">
            <rect width="212" height="212" fill={circleBg} />
            <path
              d="M106 116c21.5 0 39-17.5 39-39s-17.5-39-39-39-39 17.5-39 39 17.5 39 39 39zm0 16c-34.8 0-64 19.6-64 46v34h128v-34c0-26.4-29.2-46-64-46z"
              fill={figureColor}
            />
          </svg>
        )}
      </div>
    );
  };

  if (hasStatus) {
    const radius = 24.5;
    const circumference = 2 * Math.PI * radius;
    const gap = count > 1 ? (count > 8 ? 4 : count > 4 ? 5.2 : 7) : 0;
    const dash = count > 1 ? Math.max(2.5, (circumference - count * gap) / count) : circumference;

    return (
      <div className="relative w-[52px] h-[52px] shrink-0 flex items-center justify-center">
        <svg
          viewBox="0 0 52 52"
          className="absolute inset-0 w-full h-full pointer-events-none"
        >
          <circle
            cx="26"
            cy="26"
            r={radius}
            fill="none"
            stroke="#25D366"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeDasharray={count > 1 ? `${dash} ${gap}` : undefined}
            transform="rotate(-90 26 26)"
          />
        </svg>
        {renderInnerAvatar('w-[43px] h-[43px]')}
      </div>
    );
  }

  return renderInnerAvatar('w-[52px] h-[52px]');
};
