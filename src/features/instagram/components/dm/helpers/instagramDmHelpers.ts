import { normalizeColor } from '../../../../../utils/colorUtils';

export const ensureSolidColor = (colorStr?: string): string | undefined => {
  if (!colorStr) return undefined;
  const trimmed = colorStr.trim();
  if (trimmed.startsWith('rgba(')) {
    const match = trimmed.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
    if (match) {
      return `rgb(${match[1]}, ${match[2]}, ${match[3]})`;
    }
  }
  return normalizeColor(trimmed);
};
