/**
 * Standardisasi format jam chat menjadi "HH.MM" (mengubah ":" menjadi ".").
 */
export function formatChatTime(rawTime?: string | null, fallback = '12.00'): string {
  if (!rawTime || typeof rawTime !== 'string' || rawTime.trim() === '') {
    return fallback;
  }
  return rawTime.trim().replace(/:/g, '.');
}

/**
 * Mengambil jam dari bubble chat terakhir yang valid.
 * Digunakan saat user klik tombol "Tambah Pesan" / "Add Bubble",
 * sehingga pesan baru otomatis memakai jam yang sama dengan pesan sebelumnya.
 */
export function getLastMessageTime(messages?: any[] | null, fallback = '12.00'): string {
  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    return fallback;
  }
  // Scan dari belakang untuk mendapatkan timestamp valid paling baru
  for (let i = messages.length - 1; i >= 0; i--) {
    const m = messages[i];
    if (
      m &&
      m.type !== 'unread_divider' &&
      m.type !== 'date_divider' &&
      m.type !== 'divider' &&
      m.type !== 'system' &&
      typeof m.time === 'string' &&
      m.time.trim() !== ''
    ) {
      return formatChatTime(m.time, fallback);
    }
  }
  return fallback;
}

/**
 * Cascading Auto-Time updater ("Auto Jam"):
 * - Memperbarui jam pesan pada `targetIndex`.
 * - Otomatis menurunkan (cascade) jam baru tersebut ke semua pesan di bawahnya (idx >= targetIndex).
 * - Melewati divider tanggal atau pemberitahuan sistem.
 * - Jika `forceAll` bernilai true, akan memperbarui seluruh pesan dalam obrolan.
 */
export function cascadeMessageTime<T extends { type?: string; time?: string; [key: string]: any }>(
  messages: T[],
  targetIndex: number,
  newTime: string,
  forceAll: boolean = false
): T[] {
  if (!messages || !Array.isArray(messages) || targetIndex < 0 || targetIndex >= messages.length) {
    return messages || [];
  }
  const cleanNewTime = formatChatTime(newTime, '12.00');
  return messages.map((msg, idx) => {
    // Abaikan pembatas tanggal / divider / unread
    if (
      msg.type === 'unread_divider' ||
      msg.type === 'date_divider' ||
      msg.type === 'divider' ||
      msg.type === 'system'
    ) {
      return msg;
    }
    // Jika forceAll atau posisi pesan ada di bawah targetIndex (termasuk targetIndex)
    if (forceAll || idx >= targetIndex) {
      return { ...msg, time: cleanNewTime };
    }
    return msg;
  });
}

export type AutoTimeMode = 'smart' | 'step_1' | 'same';

export function getCurrentChatTime(separator = '.'): string {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  return `${hh}${separator}${mm}`;
}

function parseMinutesFromChatTime(raw?: string | null): number | null {
  if (!raw) return null;
  const m = String(raw).match(/(\d{1,2})[.:](\d{2})/);
  if (!m) return null;
  const h = parseInt(m[1], 10);
  const min = parseInt(m[2], 10);
  if (Number.isNaN(h) || Number.isNaN(min)) return null;
  return (h % 24) * 60 + (min % 60);
}

function formatMinutesToChatTime(totalMinutes: number, separator = '.'): string {
  const norm = ((totalMinutes % 1440) + 1440) % 1440;
  const hh = String(Math.floor(norm / 60)).padStart(2, '0');
  const mm = String(norm % 60).padStart(2, '0');
  return `${hh}${separator}${mm}`;
}

export function getNextAutoMessageTime(
  messages: Array<{ time?: string; type?: string }> = [],
  _sender?: string,
  mode: AutoTimeMode = 'smart',
  fallbackTime = '12.00',
  stepMinutes = 1
): string {
  let lastMin: number | null = null;
  let sep = fallbackTime.includes(':') ? ':' : '.';
  for (let i = messages.length - 1; i >= 0; i--) {
    const t = messages[i]?.time;
    if (t) {
      if (t.includes(':')) sep = ':';
      const parsed = parseMinutesFromChatTime(t);
      if (parsed !== null) {
        lastMin = parsed;
        break;
      }
    }
  }
  if (lastMin === null) return fallbackTime || getCurrentChatTime(sep);
  if (mode === 'same') return formatMinutesToChatTime(lastMin, sep);
  const delta = mode === 'step_1' ? Math.max(1, stepMinutes || 1) : 1;
  return formatMinutesToChatTime(lastMin + delta, sep);
}

export function autoSequenceMessageTimes<T extends { type?: string; time?: string }>(
  messages: T[],
  startTime?: string,
  mode: AutoTimeMode = 'smart',
  stepMinutes = 1,
  startIndex = 0
): T[] {
  if (!Array.isArray(messages) || messages.length === 0) return messages || [];
  let curMin = parseMinutesFromChatTime(startTime || messages.find((m) => m.time)?.time) ?? 10 * 60;
  const sep = (startTime || '').includes(':') ? ':' : '.';
  const step = mode === 'same' ? 0 : Math.max(1, stepMinutes || 1);
  return messages.map((msg, idx) => {
    if (idx < startIndex) return msg;
    if (msg.type === 'date' || msg.type === 'date_divider' || msg.type === 'unread_divider' || msg.type === 'system' || msg.type === 'timestamp') {
      return msg;
    }
    const next = { ...msg, time: formatMinutesToChatTime(curMin, sep) };
    curMin += step;
    return next;
  });
}

export function updateIMessageDateTextTime(dateText: string, newTime: string): string {
  const cleanTime = formatChatTime(newTime, '12:00').replace('.', ':');
  if (!dateText || !dateText.trim()) return `Today ${cleanTime}`;
  if (/\d{1,2}[.:]\d{2}/.test(dateText)) {
    return dateText.replace(/\d{1,2}[.:]\d{2}/, cleanTime);
  }
  return `${dateText.trim()} ${cleanTime}`;
}
