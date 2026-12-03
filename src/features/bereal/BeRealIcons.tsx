import React, { useId } from 'react';
import { Disc3, Globe, Lock, Music, Users } from 'lucide-react';
import { BeRealAudience, BeRealMusicIconType } from '../../types';

export const SendTriangleIcon: React.FC<{ className?: string }> = ({
  className = 'w-[18px] h-[18px]',
}) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M6.4 4.35C5.2 3.65 3.7 4.52 3.7 5.9v12.2c0 1.38 1.5 2.25 2.7 1.55l10.6-6.1c1.2-.69 1.2-2.41 0-3.1L6.4 4.35Z" />
  </svg>
);

export const SendStatusIcon: React.FC<{
  slashed?: boolean;
  className?: string;
}> = ({ slashed = false, className = 'w-[14px] h-[14px]' }) => {
  const maskId = useId();
  const planePath =
    'M21.426 2.574a1.1 1.1 0 0 0-1.158-.252L2.946 8.952a1.1 1.1 0 0 0-.094 2.012l6.972 3.224 3.224 6.972a1.1 1.1 0 0 0 2.012-.094l6.63-17.322a1.1 1.1 0 0 0-.264-1.17Z';

  if (!slashed) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d={planePath} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className={className}>
      <defs>
        <mask id={maskId}>
          <rect x="0" y="0" width="24" height="24" fill="white" />
          <line
            x1="2.5"
            y1="2.5"
            x2="21.5"
            y2="21.5"
            stroke="black"
            strokeWidth="4.4"
            strokeLinecap="round"
          />
        </mask>
      </defs>
      <path d={planePath} fill="currentColor" mask={`url(#${maskId})`} />
      <line
        x1="3"
        y1="3"
        x2="21"
        y2="21"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
};

export const AudienceIcon: React.FC<{
  audience: BeRealAudience;
  useLightPill: boolean;
}> = ({ audience, useLightPill }) => {
  const iconColor = useLightPill ? 'text-[#111111]' : 'text-white';
  if (audience === 'friends-of-friends') {
    return <Users className={`w-[14px] h-[14px] ${iconColor} shrink-0 stroke-[2.2]`} />;
  }
  if (audience === 'everyone') {
    return <Globe className={`w-[14px] h-[14px] ${iconColor} shrink-0 stroke-[2.2]`} />;
  }
  return <Lock className={`w-[13.5px] h-[13.5px] ${iconColor} shrink-0 stroke-[2.2]`} />;
};

export const MusicPillIcon: React.FC<{
  musicIconType: BeRealMusicIconType;
  useLightPill: boolean;
}> = ({ musicIconType, useLightPill }) => {
  const iconColor = useLightPill ? 'text-[#111111]' : 'text-white';
  if (musicIconType === 'disc') {
    return <Disc3 className={`w-[16px] h-[16px] ${iconColor} shrink-0 stroke-[2]`} />;
  }
  if (musicIconType === 'spotify') {
    return (
      <span className="w-[16px] h-[16px] rounded-full bg-[#1ED760] flex items-center justify-center shrink-0">
        <Music className="w-[10px] h-[10px] text-black stroke-[2.5]" />
      </span>
    );
  }
  if (musicIconType === 'apple') {
    return (
      <span className="w-[16px] h-[16px] rounded-full bg-[#FA243C] flex items-center justify-center shrink-0">
        <Music className="w-[10px] h-[10px] text-white stroke-[2.4]" />
      </span>
    );
  }
  return <Music className={`w-[16px] h-[16px] ${iconColor} shrink-0 stroke-[2.1]`} />;
};
