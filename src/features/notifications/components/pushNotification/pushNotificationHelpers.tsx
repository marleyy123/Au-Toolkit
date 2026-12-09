import React from 'react';
import { NotificationAppPlatform, NotificationThemePreset } from '../../../../types';

export const PLATFORM_OPTIONS: { id: NotificationAppPlatform; name: string; appName: string }[] = [
  { id: 'whatsapp', name: 'WhatsApp', appName: 'WHATSAPP' },
  { id: 'instagram', name: 'Instagram', appName: 'INSTAGRAM' },
  { id: 'tiktok', name: 'TikTok', appName: 'TIKTOK' },
  { id: 'x', name: 'X (Twitter)', appName: 'X' },
  { id: 'line', name: 'LINE', appName: 'LINE' },
];

export const THEME_OPTIONS: { id: NotificationThemePreset; name: string; nameId: string }[] = [
  { id: 'glass-light', name: 'iOS Frosted Glass Light', nameId: 'Kaca Buram Terang iOS' },
  { id: 'glass-dark', name: 'iOS Frosted Glass Dark', nameId: 'Kaca Buram Gelap iOS' },
  { id: 'solid-white', name: 'Solid Pure White', nameId: 'Putih Solid Polos' },
  { id: 'solid-dark', name: 'Solid Pure Dark', nameId: 'Gelap Solid Polos' },
  { id: 'custom', name: 'Custom Accent Colors', nameId: 'Warna Aksen Kustom' },
];

export const getPlatformMeta = (plat: NotificationAppPlatform): {
  defaultName: string;
  badgeBg: string;
  badgeStyle?: React.CSSProperties;
  icon: React.ReactNode;
  fullIcon: React.ReactNode;
} => {
  switch (plat) {
    case 'whatsapp':
      return {
        defaultName: 'WHATSAPP',
        badgeBg: 'bg-[#25D366]',
        // Optical scale enlarged to match TikTok & X (viewBox 2..22 vs 0..24)
        icon: (
          <svg viewBox="0 0 24 24" className="w-[19px] h-[19px] fill-white">
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 6.46 17.5 2 12.04 2ZM12.04 20.15C10.55 20.15 9.09 19.75 7.82 18.99L7.52 18.81L4.41 19.63L5.24 16.6L5.04 16.29C4.21 14.97 3.77 13.46 3.77 11.91C3.77 7.36 7.48 3.64 12.04 3.64C16.6 3.64 20.31 7.35 20.31 11.91C20.31 16.47 16.6 20.15 12.04 20.15ZM16.57 14.39C16.32 14.27 15.1 13.67 14.87 13.58C14.65 13.5 14.48 13.46 14.32 13.7C14.16 13.95 13.69 14.5 13.55 14.67C13.4 14.83 13.26 14.85 13.01 14.73C12.76 14.6 11.97 14.34 11.03 13.51C10.3 12.86 9.8 12.06 9.66 11.81C9.52 11.56 9.64 11.43 9.77 11.3C9.88 11.19 10.02 11.01 10.14 10.87C10.26 10.73 10.3 10.63 10.39 10.46C10.47 10.29 10.43 10.15 10.37 10.03C10.31 9.9 9.82 8.7 9.61 8.21C9.41 7.72 9.21 7.79 9.06 7.78C8.92 7.78 8.75 7.78 8.59 7.78C8.42 7.78 8.16 7.84 7.93 8.09C7.7 8.34 7.06 8.94 7.06 10.16C7.06 11.38 7.95 12.56 8.07 12.72C8.19 12.89 9.81 15.39 12.3 16.46C12.89 16.71 13.35 16.87 13.71 16.98C14.31 17.17 14.85 17.14 15.28 17.08C15.76 17.01 16.77 16.47 16.98 15.88C17.19 15.29 17.19 14.79 17.13 14.68C17.07 14.58 16.82 14.52 16.57 14.39Z" />
          </svg>
        ),
        fullIcon: (
          <div className="w-11 h-11 rounded-[11px] bg-[#25D366] flex items-center justify-center shadow-md select-none shrink-0">
            <svg viewBox="0 0 24 24" className="w-[30px] h-[30px] fill-white">
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 6.46 17.5 2 12.04 2ZM12.04 20.15C10.55 20.15 9.09 19.75 7.82 18.99L7.52 18.81L4.41 19.63L5.24 16.6L5.04 16.29C4.21 14.97 3.77 13.46 3.77 11.91C3.77 7.36 7.48 3.64 12.04 3.64C16.6 3.64 20.31 7.35 20.31 11.91C20.31 16.47 16.6 20.15 12.04 20.15ZM16.57 14.39C16.32 14.27 15.1 13.67 14.87 13.58C14.65 13.5 14.48 13.46 14.32 13.7C14.16 13.95 13.69 14.5 13.55 14.67C13.4 14.83 13.26 14.85 13.01 14.73C12.76 14.6 11.97 14.34 11.03 13.51C10.3 12.86 9.8 12.06 9.66 11.81C9.52 11.56 9.64 11.43 9.77 11.3C9.88 11.19 10.02 11.01 10.14 10.87C10.26 10.73 10.3 10.63 10.39 10.46C10.47 10.29 10.43 10.15 10.37 10.03C10.31 9.9 9.82 8.7 9.61 8.21C9.41 7.72 9.21 7.79 9.06 7.78C8.92 7.78 8.75 7.78 8.59 7.78C8.42 7.78 8.16 7.84 7.93 8.09C7.7 8.34 7.06 8.94 7.06 10.16C7.06 11.38 7.95 12.56 8.07 12.72C8.19 12.89 9.81 15.39 12.3 16.46C12.89 16.71 13.35 16.87 13.71 16.98C14.31 17.17 14.85 17.14 15.28 17.08C15.76 17.01 16.77 16.47 16.98 15.88C17.19 15.29 17.19 14.79 17.13 14.68C17.07 14.58 16.82 14.52 16.57 14.39Z" />
            </svg>
          </div>
        ),
      };
    case 'instagram':
      return {
        defaultName: 'INSTAGRAM',
        badgeBg: 'instagram-icon',
        badgeStyle: {
          background:
            'radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)',
        },
        icon: (
          <svg viewBox="0 0 24 24" className="w-[19.5px] h-[19.5px] fill-none stroke-white stroke-[2.1]">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <circle cx="17.5" cy="6.5" r="1.25" className="fill-white stroke-none" />
          </svg>
        ),
        fullIcon: (
          <div
            className="w-11 h-11 rounded-[11px] flex items-center justify-center shadow-md select-none shrink-0"
            style={{
              background:
                'radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)',
            }}
          >
            <svg viewBox="0 0 24 24" className="w-[30px] h-[30px] fill-none stroke-white stroke-[2.1]">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <circle cx="17.5" cy="6.5" r="1.3" className="fill-white stroke-none" />
            </svg>
          </div>
        ),
      };
    case 'tiktok':
      return {
        defaultName: 'TIKTOK',
        badgeBg: 'bg-black',
        icon: (
          <svg viewBox="0 0 24 24" className="w-[16px] h-[16px] fill-white">
            <path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.24 1.07-.14 1.61.24 1.64 1.82 2.89 3.5 2.77 1.81-.02 3.25-1.48 3.32-3.29.09-3.97.04-7.94.05-11.91.02-2.45.02-4.91.02-7.37z" />
          </svg>
        ),
        fullIcon: (
          <div className="w-11 h-11 rounded-[11px] bg-black flex items-center justify-center shadow-md select-none shrink-0">
            <svg viewBox="0 0 24 24" className="w-[26px] h-[26px] fill-white">
              <path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.24 1.07-.14 1.61.24 1.64 1.82 2.89 3.5 2.77 1.81-.02 3.25-1.48 3.32-3.29.09-3.97.04-7.94.05-11.91.02-2.45.02-4.91.02-7.37z" />
            </svg>
          </div>
        ),
      };
    case 'line':
      return {
        defaultName: 'LINE',
        badgeBg: 'bg-[#06C755]',
        icon: (
          <svg viewBox="0 0 24 24" className="w-[17px] h-[17px] fill-white">
            <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" />
          </svg>
        ),
        fullIcon: (
          <div className="w-11 h-11 rounded-[11px] bg-[#06C755] flex items-center justify-center shadow-md select-none shrink-0">
            <svg viewBox="0 0 24 24" className="w-[27px] h-[27px] fill-white">
              <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" />
            </svg>
          </div>
        ),
      };
    case 'x':
    default:
      return {
        defaultName: 'X',
        badgeBg: 'bg-black',
        icon: (
          <svg viewBox="0 0 24 24" className="w-[15.5px] h-[15.5px] fill-white">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
        ),
        fullIcon: (
          <div className="w-11 h-11 rounded-[11px] bg-black flex items-center justify-center shadow-md select-none shrink-0">
            <svg viewBox="0 0 24 24" className="w-[25px] h-[25px] fill-white">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </div>
        ),
      };
  }
};

export const getBannerThemeClasses = (theme: string) => {
  switch (theme) {
    case 'glass-dark':
      return {
        bg: 'bg-black/65 backdrop-blur-xl border border-white/15 text-white shadow-2xl shadow-black/40',
        appNameColor: 'text-white/60',
        timeColor: 'text-white/50',
        senderColor: 'text-white font-bold',
        messageColor: 'text-white/90',
      };
    case 'solid-white':
      return {
        bg: 'bg-white border border-slate-200/80 text-slate-900 shadow-xl shadow-slate-300/40',
        appNameColor: 'text-slate-400',
        timeColor: 'text-slate-400',
        senderColor: 'text-slate-900 font-bold',
        messageColor: 'text-slate-700',
      };
    case 'solid-dark':
      return {
        bg: 'bg-neutral-900 border border-neutral-800 text-white shadow-2xl shadow-black/50',
        appNameColor: 'text-neutral-400',
        timeColor: 'text-neutral-500',
        senderColor: 'text-white font-bold',
        messageColor: 'text-neutral-200',
      };
    case 'custom':
      return {
        bg: 'shadow-2xl backdrop-blur-md',
        appNameColor: 'opacity-65',
        timeColor: 'opacity-55',
        senderColor: 'font-bold',
        messageColor: 'opacity-90',
      };
    case 'glass-light':
    default:
      return {
        bg: 'bg-white/85 backdrop-blur-xl border border-white/50 text-slate-900 shadow-xl shadow-black/10',
        appNameColor: 'text-slate-500',
        timeColor: 'text-slate-400',
        senderColor: 'text-slate-900 font-bold',
        messageColor: 'text-slate-800',
      };
  }
};

export const getBackgroundStyle = (
  customWallpaperUrl: string | undefined,
  notificationMode: string,
  musicCardTheme: string,
  theme: string
) => {
  const wallpaperUrl = typeof customWallpaperUrl === 'string' ? customWallpaperUrl.trim() : '';
  if (wallpaperUrl) {
    const safeWallpaperUrl = wallpaperUrl.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
    return {
      backgroundImage: `url("${safeWallpaperUrl}")`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
    };
  }
  const isLightCanvas =
    notificationMode === 'music'
      ? musicCardTheme === 'light'
      : theme === 'glass-light' || theme === 'solid-white' || !theme;
  if (isLightCanvas) {
    return {
      background: 'linear-gradient(135deg, #E2E8F0 0%, #F1F5F9 50%, #DBEAFE 100%)',
    };
  }
  return {
    background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
  };
};
