export const isDarkColor = (hexOrColor?: string): boolean => {
  if (!hexOrColor) return false;
  let color = hexOrColor.replace('#', '').trim();
  if (color.length === 3) {
    color = color.split('').map((c) => c + c).join('');
  }
  if (color.length !== 6) return false;
  const r = parseInt(color.substring(0, 2), 16);
  const g = parseInt(color.substring(2, 4), 16);
  const b = parseInt(color.substring(4, 6), 16);
  if (isNaN(r) || isNaN(g) || isNaN(b)) return false;
  const yiq = (r * 299 + g * 587 + b * 114) / 1000;
  return yiq < 128;
};
