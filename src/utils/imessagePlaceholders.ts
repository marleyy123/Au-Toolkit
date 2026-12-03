// Offline-safe base64 SVG data URLs for iMessage default contact avatar and default composer image attachment.
// Base64 encoding guarantees 100% reliable rendering across domToCanvas, html2canvas, html-to-image, and all browsers.

const toBase64Svg = (svg: string): string => {
  const utf8Bytes = new TextEncoder().encode(svg.trim());
  let binary = '';
  for (let i = 0; i < utf8Bytes.length; i += 1) {
    binary += String.fromCharCode(utf8Bytes[i]);
  }
  return `data:image/svg+xml;base64,${btoa(binary)}`;
};

export const DEFAULT_IMESSAGE_AVATAR_DATA_URL = toBase64Svg(`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
    <defs>
      <radialGradient id="bg" cx="35%" cy="28%" r="85%">
        <stop offset="0%" stop-color="#6e5a4f"/>
        <stop offset="55%" stop-color="#3a302b"/>
        <stop offset="100%" stop-color="#191615"/>
      </radialGradient>
      <linearGradient id="shirt" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#d6cbbd"/>
        <stop offset="100%" stop-color="#a89a8a"/>
      </linearGradient>
    </defs>
    <rect width="120" height="120" fill="url(#bg)"/>
    <ellipse cx="60" cy="108" rx="42" ry="30" fill="url(#shirt)"/>
    <circle cx="60" cy="48" r="21" fill="#e5c5ae"/>
    <path d="M38 46c1-16 12-26 24-26 13 0 23 9 23 25-4-8-12-11-23-11-11 0-19 4-24 12z" fill="#3a2820"/>
    <rect x="48" y="84" width="24" height="22" rx="6" fill="#d39c3d" opacity="0.72"/>
  </svg>
`);

export const DEFAULT_IMESSAGE_COMPOSER_PHOTO_DATA_URL = toBase64Svg(`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320">
    <defs>
      <linearGradient id="cabin" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#4e463d"/>
        <stop offset="45%" stop-color="#2b2623"/>
        <stop offset="100%" stop-color="#141213"/>
      </linearGradient>
      <linearGradient id="seat" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#cbbba8"/>
        <stop offset="100%" stop-color="#8b7d6e"/>
      </linearGradient>
      <linearGradient id="windowGlow" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#b9a996" stop-opacity="0.7"/>
        <stop offset="100%" stop-color="#5a5046" stop-opacity="0.1"/>
      </linearGradient>
      <radialGradient id="faceGlow" cx="50%" cy="42%" r="45%">
        <stop offset="0%" stop-color="#f2d5c4"/>
        <stop offset="100%" stop-color="#d4ad98"/>
      </radialGradient>
    </defs>
    <rect width="320" height="320" fill="url(#cabin)"/>
    <polygon points="0,0 145,0 85,120 0,95" fill="url(#windowGlow)"/>
    <path d="M40 165c28-24 72-35 128-35 45 0 85 18 112 52v138H40V165z" fill="url(#seat)" opacity="0.45"/>
    <ellipse cx="164" cy="265" rx="74" ry="72" fill="#18181b"/>
    <path d="M126 142c0 34-18 82-22 126h120c-6-45-18-92-22-126z" fill="#4f392d"/>
    <ellipse cx="164" cy="130" rx="46" ry="52" fill="#3a2820"/>
    <ellipse cx="164" cy="134" rx="34" ry="41" fill="url(#faceGlow)"/>
    <path d="M130 124c8-20 26-28 42-28 16 0 28 10 32 28-8-10-18-14-34-14-16 0-28 5-40 14z" fill="#3a2820"/>
    <path d="M116 205l96 72" stroke="#537294" stroke-width="18" stroke-linecap="round"/>
    <circle cx="151" cy="134" r="2.6" fill="#2b211c"/>
    <path d="M170 135c4-3 9-3 13 0" stroke="#2b211c" stroke-width="2.5" stroke-linecap="round" fill="none"/>
    <path d="M158 153c4 3 10 3 14 0" stroke="#b97a72" stroke-width="2.6" stroke-linecap="round" fill="none"/>
  </svg>
`);

