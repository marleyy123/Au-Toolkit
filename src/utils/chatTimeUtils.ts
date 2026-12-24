export type AutoTimeMode = 'smart' | 'step_1' | 'same';

const NON_TIMESTAMP_TYPES = new Set([
  'unread_divider',
  'date_divider',
  'divider',
  'system',
  'date',
  'timestamp',
]);

export function isDividerOrSystemMsg(msg: any): boolean {
  return Boolean(msg && msg.type && NON_TIMESTAMP_TYPES.has(msg.type));
}

export function formatChatTime(rawTime?: string | null, fallback = '12.00'): string {
  if (!rawTime || typeof rawTime !== 'string' || rawTime.trim() === '') {
    return fallback;
  }
  return rawTime.trim().replace(/:/g, '.');
}

export function getCurrentChatTime(separator: string = '.'): string {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  return `${hh}${separator}${mm}`;
}

export interface ParsedChatTime {
  minutes: number;
  separator: '.' | ':';
  is12Hour: boolean;
}

export function parseChatTimeToMinutes(rawTime?: string | null): ParsedChatTime | null {
  if (!rawTime || typeof rawTime !== 'string') return null;
  const trimmed = rawTime.trim();
  if (!trimmed) return null;

  const amPmMatch = trimmed.match(/^(\d{1,2})([.:])(\d{2})\s*(AM|PM)$/i);
  if (amPmMatch) {
    let hours = parseInt(amPmMatch[1], 10);
    const separator = amPmMatch[2] === ':' ? ':' : '.';
    const mins = parseInt(amPmMatch[3], 10);
    const period = amPmMatch[4].toUpperCase();
    if (isNaN(hours) || isNaN(mins) || mins > 59 || hours < 1 || hours > 12) return null;
    if (period === 'PM' && hours < 12) hours += 12;
    if (period === 'AM' && hours === 12) hours = 0;
    return { minutes: hours * 60 + mins, separator, is12Hour: true };
  }

  const match24 = trimmed.match(/(\d{1,2})([.:])(\d{2})/);
  if (!match24) return null;

  const hours = parseInt(match24[1], 10);
  const separator = match24[2] === ':' ? ':' : '.';
  const mins = parseInt(match24[3], 10);
  if (isNaN(hours) || isNaN(mins) || hours < 0 || hours > 23 || mins < 0 || mins > 59) {
    return null;
  }

  return { minutes: hours * 60 + mins, separator, is12Hour: false };
}

export function formatMinutesToChatTime(
  totalMinutes: number,
  separator: '.' | ':' = '.',
  is12Hour = false
): string {
  const normalized = ((Math.round(totalMinutes) % 1440) + 1440) % 1440;
  const hours24 = Math.floor(normalized / 60);
  const mins = normalized % 60;
  const mm = String(mins).padStart(2, '0');

  if (is12Hour) {
    const period = hours24 >= 12 ? 'PM' : 'AM';
    const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
    return `${hours12}${separator}${mm} ${period}`;
  }

  const hh = String(hours24).padStart(2, '0');
  return `${hh}${separator}${mm}`;
}

export function addMinutesToChatTime(
  rawTime?: string | null,
  deltaMinutes = 1,
  fallback = '12.00'
): string {
  const parsed = parseChatTimeToMinutes(rawTime);
  if (!parsed) {
    const parsedFallback = parseChatTimeToMinutes(fallback);
    if (!parsedFallback) return fallback;
    return formatMinutesToChatTime(
      parsedFallback.minutes + deltaMinutes,
      parsedFallback.separator,
      parsedFallback.is12Hour
    );
  }
  return formatMinutesToChatTime(
    parsed.minutes + deltaMinutes,
    parsed.separator,
    parsed.is12Hour
  );
}

export function getLastMessageTime(messages?: any[] | null, fallback = '12.00'): string {
  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    return fallback;
  }

  for (let i = messages.length - 1; i >= 0; i--) {
    const m = messages[i];
    if (
      m &&
      !isDividerOrSystemMsg(m) &&
      typeof m.time === 'string' &&
      m.time.trim() !== ''
    ) {
      return formatChatTime(m.time, fallback);
    }
  }

  const firstValid = messages.find(
    (m) =>
      m &&
      !isDividerOrSystemMsg(m) &&
      typeof m.time === 'string' &&
      m.time.trim() !== ''
  );
  if (firstValid && firstValid.time) {
    return formatChatTime(firstValid.time, fallback);
  }

  return fallback;
}

function normalizeSender(sender?: string): string {
  if (!sender) return '';
  if (sender === 'me' || sender === 'outgoing') return 'right';
  if (sender === 'them' || sender === 'incoming') return 'left';
  return sender;
}

export function getNextAutoMessageTime(
  messages?: any[] | null,
  nextSender?: string,
  mode: AutoTimeMode = 'smart',
  fallback = '12.00',
  stepMinutes = 1
): string {
  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    return fallback;
  }

  let lastValidIndex = -1;
  for (let i = messages.length - 1; i >= 0; i--) {
    const m = messages[i];
    if (m && !isDividerOrSystemMsg(m) && typeof m.time === 'string' && m.time.trim() !== '') {
      lastValidIndex = i;
      break;
    }
  }

  if (lastValidIndex === -1) {
    return fallback;
  }

  const lastMsg = messages[lastValidIndex];
  const baseTime = lastMsg.time;

  if (mode === 'same') {
    return formatChatTime(baseTime, fallback);
  }

  if (mode === 'step_1') {
    return addMinutesToChatTime(baseTime, stepMinutes, fallback);
  }

  const lastSender = normalizeSender(lastMsg.sender);
  const incomingSender = normalizeSender(nextSender);

  if (incomingSender && lastSender && incomingSender !== lastSender) {
    return addMinutesToChatTime(baseTime, stepMinutes, fallback);
  }

  let consecutiveSameTimeCount = 0;
  for (let i = lastValidIndex; i >= 0; i--) {
    const m = messages[i];
    if (isDividerOrSystemMsg(m)) continue;
    if (
      normalizeSender(m.sender) === lastSender &&
      formatChatTime(m.time, fallback) === formatChatTime(baseTime, fallback)
    ) {
      consecutiveSameTimeCount++;
    } else {
      break;
    }
  }

  if (consecutiveSameTimeCount >= 2) {
    return addMinutesToChatTime(baseTime, stepMinutes, fallback);
  }

  return formatChatTime(baseTime, fallback);
}

export function updateIMessageDateTextTime(dateText: string, newTime: string): string {
  if (!dateText || !dateText.trim()) return `Today ${newTime}`;
  const timePattern = /(\d{1,2}[.:]\d{2}(?:\s*(?:AM|PM))?)$/i;
  if (timePattern.test(dateText.trim())) {
    return dateText.trim().replace(timePattern, newTime);
  }
  return `${dateText.trim()} ${newTime}`;
}

export function autoSequenceMessageTimes<
  T extends { type?: string; time?: string; sender?: string; dateText?: string; [key: string]: any }
>(
  messages: T[],
  startTime?: string,
  mode: AutoTimeMode = 'smart',
  stepMinutes = 1,
  startIndex = 0
): T[] {
  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    return messages || [];
  }

  const effectiveStart = startTime || messages.find((m) => m.time)?.time || '12.00';
  const parsedStart = parseChatTimeToMinutes(effectiveStart);
  const sep = parsedStart?.separator ?? (effectiveStart.includes(':') ? ':' : '.');
  const is12h = parsedStart?.is12Hour ?? false;
  let currentMinutes = parsedStart ? parsedStart.minutes : 12 * 60;
  let lastSender = '';
  let burstAtMinute = 0;
  let isFirstMessage = true;

  return messages.map((msg, idx) => {
    if (idx < startIndex) return msg;

    if (isDividerOrSystemMsg(msg)) {
      if (msg.type === 'date' && msg.dateText) {
        const t = formatMinutesToChatTime(currentMinutes, sep, is12h);
        return { ...msg, dateText: updateIMessageDateTextTime(msg.dateText, t) };
      }
      return msg;
    }

    const senderNorm = normalizeSender(msg.sender);

    if (isFirstMessage) {
      isFirstMessage = false;
      burstAtMinute = 1;
      lastSender = senderNorm;
    } else if (mode === 'same') {
      // Keep currentMinutes unchanged
    } else if (mode === 'step_1') {
      currentMinutes += stepMinutes;
    } else {
      if (senderNorm && lastSender && senderNorm !== lastSender) {
        currentMinutes += stepMinutes;
        burstAtMinute = 1;
      } else {
        burstAtMinute += 1;
        if (burstAtMinute > 2) {
          currentMinutes += stepMinutes;
          burstAtMinute = 1;
        }
      }
      lastSender = senderNorm;
    }

    const formatted = formatMinutesToChatTime(currentMinutes, sep, is12h);
    const nextMsg: T = { ...msg, time: formatted };
    if (msg.showDateHeader && msg.dateText) {
      nextMsg.dateText = updateIMessageDateTextTime(msg.dateText, formatted);
    }
    return nextMsg;
  });
}

export function cascadeMessageTime<
  T extends { type?: string; time?: string; sender?: string; dateText?: string; [key: string]: any }
>(
  messages: T[],
  targetIndex: number,
  newTime: string,
  forceAll: boolean = false,
  mode: AutoTimeMode = 'same',
  stepMinutes = 1
): T[] {
  if (!messages || !Array.isArray(messages) || targetIndex < 0 || targetIndex >= messages.length) {
    return messages || [];
  }

  const startIndex = forceAll ? 0 : targetIndex;

  if (mode === 'same') {
    const cleanNewTime = formatChatTime(newTime, '12.00');
    return messages.map((msg, idx) => {
      if (isDividerOrSystemMsg(msg)) return msg;
      if (forceAll || idx >= targetIndex) {
        return { ...msg, time: cleanNewTime };
      }
      return msg;
    });
  }

  return autoSequenceMessageTimes(messages, newTime, mode, stepMinutes, startIndex);
}

export function applyTimeToDownstream<
  T extends { type?: string; time?: string; sender?: string; dateText?: string; [key: string]: any }
>(
  messages: T[],
  startIndex: number,
  newTime: string,
  mode: AutoTimeMode = 'same',
  stepMinutes = 1
): T[] {
  if (!messages || !Array.isArray(messages)) return messages || [];
  return autoSequenceMessageTimes(messages, newTime, mode, stepMinutes, startIndex);
}
