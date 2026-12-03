import React from 'react';
import { MapPin } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { getCardSurfaceStyle } from './chatAttachmentHelpers';

export const ChatLocationCard: React.FC<{
  locationName?: string;
  locationAddress?: string;
  locationType?: 'pinned' | 'live';
  locationUntil?: string;
  locationAvatar?: string;
  sharerName?: string;
  bgColor?: string;
  bgStyle?: React.CSSProperties;
  textColor?: string;
  isOutgoing?: boolean;
  isDark?: boolean;
}> = ({
  locationName,
  locationAddress,
  locationType = 'pinned',
  locationUntil,
  locationAvatar,
  sharerName,
  bgColor,
  bgStyle,
  textColor,
  isOutgoing = false,
  isDark = false,
}) => {
  const { isId } = useLanguage();
  const isLive = locationType === 'live';
  const resolvedText = textColor || (isOutgoing ? '#ffffff' : isDark ? '#ffffff' : '#111827');
  const cardStyle = getCardSurfaceStyle(
    bgColor,
    bgStyle,
    isDark ? '#1f2c34' : '#ffffff',
    resolvedText
  );

  const cleanLocName = locationName?.trim();
  const isDefaultLocName =
    !cleanLocName ||
    cleanLocName.toLowerCase() === 'live location' ||
    cleanLocName.toLowerCase() === 'lokasi terkini' ||
    cleanLocName.toLowerCase() === 'shared location' ||
    cleanLocName.toLowerCase() === 'lokasi dibagikan';

  const cleanSharer = sharerName?.trim();
  const liveSharingText = !isDefaultLocName
    ? cleanLocName!.toLowerCase().includes('sharing') || cleanLocName!.toLowerCase().includes('berbagi')
      ? cleanLocName!
      : isId
      ? `${cleanLocName!} sedang berbagi`
      : `${cleanLocName!} is sharing`
    : cleanSharer === 'You' || cleanSharer === 'Kamu'
    ? isId
      ? 'Kamu sedang berbagi'
      : 'You are sharing'
    : isId
    ? `${cleanSharer || 'Pengguna'} sedang berbagi`
    : `${cleanSharer || 'User'} is sharing`;

  return (
    <div
      style={cardStyle}
      className="w-[215px] rounded-[18px] overflow-hidden shadow-xs border border-black/10"
    >
      <div className="h-[92px] w-full relative bg-gradient-to-br from-emerald-100 via-teal-50 to-sky-100 dark:from-emerald-950 dark:via-slate-900 dark:to-sky-950 flex items-center justify-center overflow-hidden">
        {/* Stylized Map Grid */}
        <div
          className="absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(16,185,129,0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,185,129,0.28) 1px, transparent 1px)',
            backgroundSize: '18px 18px',
          }}
        />
        <div className="absolute inset-x-0 top-1/2 h-2 bg-amber-300/60 -rotate-6" />
        <div className="absolute inset-y-0 left-[38%] w-1.5 bg-white/50 rotate-12" />
        {isLive ? (
          <div className="relative z-10 flex items-center justify-center">
            <div className="w-13 h-13 rounded-full bg-purple-500/25 flex items-center justify-center">
              {locationAvatar && locationAvatar.trim() !== '' ? (
                <div className="w-9 h-9 rounded-full border-2 border-white shadow-md overflow-hidden bg-slate-200">
                  <img
                    src={locationAvatar.trim()}
                    alt="Live location"
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="w-8 h-8 rounded-full bg-purple-600 text-white shadow-md flex items-center justify-center ring-2 ring-white">
                  <MapPin className="w-4 h-4" />
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="relative z-10 w-8 h-8 rounded-full bg-rose-500 text-white shadow-md flex items-center justify-center ring-2 ring-white">
            <MapPin className="w-4 h-4" />
          </div>
        )}
      </div>

      {isLive ? (
        <div className="px-3 pt-2.5 pb-2.5 flex flex-col gap-2">
          <div className="flex flex-col">
            <span className="text-[11px] font-medium opacity-75 leading-tight truncate">
              {isId ? 'Lokasi terkini' : 'Live location'}
            </span>
            <span className="text-[13px] font-semibold leading-tight truncate mt-0.5">
              {liveSharingText}
            </span>
            {locationUntil && locationUntil.trim() !== '' && (
              <span className="text-[10.5px] opacity-70 leading-tight truncate mt-0.5">
                {isId ? `Sampai ${locationUntil.trim()}` : `Until ${locationUntil.trim()}`}
              </span>
            )}
          </div>
          <div
            className={`w-full py-1.5 px-3 rounded-xl text-center text-[12px] font-semibold select-none ${
              isOutgoing || bgStyle?.background || bgStyle?.backgroundColor
                ? 'bg-white/20 text-white'
                : isDark
                ? 'bg-white/12 text-white'
                : 'bg-black/[0.06] text-slate-900'
            }`}
          >
            {isId ? 'Lihat' : 'View'}
          </div>
        </div>
      ) : (
        <div className="px-3 py-2 flex flex-col">
          <span className="text-[12.5px] font-semibold leading-tight truncate">
            {cleanLocName || (isId ? 'Lokasi Dibagikan' : 'Shared Location')}
          </span>
          <span className="text-[10.5px] opacity-70 mt-0.5 truncate">
            {locationAddress?.trim() || (isId ? 'Lokasi disematkan' : 'Pinned location')}
          </span>
        </div>
      )}
    </div>
  );
};

export const ChatViewOnceCard: React.FC<{
  label?: string;
  opened?: boolean;
  iconPosition?: 'left' | 'right';
  badgeColor?: string;
  bgColor?: string;
  bgStyle?: React.CSSProperties;
  textColor?: string;
  isOutgoing?: boolean;
  isDark?: boolean;
}> = ({
  label,
  opened = false,
  iconPosition = 'left',
  badgeColor,
  bgColor,
  bgStyle,
  textColor,
  isOutgoing = false,
  isDark = false,
}) => {
  const { isId } = useLanguage();
  const resolvedText = textColor || (isOutgoing ? '#ffffff' : isDark ? '#ffffff' : '#111827');
  const cardStyle = getCardSurfaceStyle(
    bgColor,
    bgStyle,
    isDark ? '#1f2c34' : '#ffffff',
    resolvedText
  );
  const resolvedBadge = badgeColor || (isOutgoing ? '#ffffff' : '#00A884');

  const circleEl = opened ? (
    <span
      style={{ borderColor: isOutgoing ? 'rgba(255,255,255,0.65)' : '#8696a0' }}
      className="w-5 h-5 rounded-full border-2 border-dashed shrink-0 opacity-75"
    />
  ) : (
    <span
      style={{ borderColor: resolvedBadge, color: resolvedBadge }}
      className="w-5 h-5 rounded-full border-2 border-dashed flex items-center justify-center text-[10px] font-bold shrink-0"
    >
      1
    </span>
  );

  const trimmedLabel = label?.trim() || '';
  const isDefaultPhotoOrOpened =
    !trimmedLabel ||
    trimmedLabel === 'Photo' ||
    trimmedLabel === 'Foto' ||
    trimmedLabel === 'Video' ||
    trimmedLabel === 'Opened' ||
    trimmedLabel === 'Dibuka';
  const labelEl = (
    <span className={`text-[13px] font-medium ${opened ? 'opacity-65 italic' : ''}`}>
      {opened
        ? (!isDefaultPhotoOrOpened ? trimmedLabel : (isId ? 'Dibuka' : 'Opened'))
        : (trimmedLabel && trimmedLabel !== 'Photo' && trimmedLabel !== 'Foto'
            ? trimmedLabel
            : (isId ? 'Foto' : 'Photo'))}
    </span>
  );

  return (
    <div
      style={cardStyle}
      className={`px-3.5 py-2.5 rounded-[18px] inline-flex items-center ${
        iconPosition === 'right' ? 'justify-between min-w-[120px]' : 'min-w-[140px]'
      } gap-2.5 shadow-2xs border border-black/10`}
    >
      {iconPosition === 'right' ? (
        <>
          {labelEl}
          {circleEl}
        </>
      ) : (
        <>
          {circleEl}
          {labelEl}
        </>
      )}
    </div>
  );
};

