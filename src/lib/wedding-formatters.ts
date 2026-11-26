/* ═══════════════════════════════════════════════════════════
   ElCelebrate — Pure Wedding Display & Calendar URL Helpers
   ═══════════════════════════════════════════════════════════ */

const PARENT_PREFIX_REGEX = /^(?:(?:putri|putra)\s+dari\s*:?\s*)+/i;
const ACCOUNT_HOLDER_PREFIX_REGEX = /^(?:a\s*[./]\s*n\.?\s*:?\s*)+/i;
const TIME_TOKEN_REGEX = /(\d{1,2})[:.](\d{2})/g;

/**
 * Normalize parent lineage text so "Putri dari " or "Putra dari " never renders twice.
 */
export function formatParentLabel(role: 'bride' | 'groom', raw?: string | null): string {
  const trimmed = (raw ?? '').trim();
  if (!trimmed) return '';

  const cleaned = trimmed.replace(PARENT_PREFIX_REGEX, '').trim();
  if (!cleaned) return '';

  const prefix = role === 'bride' ? 'Putri dari' : 'Putra dari';
  return `${prefix} ${cleaned}`;
}

/**
 * Normalize bank/e-wallet account holder text so "a.n. " never renders twice.
 */
export function formatAccountHolder(raw?: string | null): string {
  const trimmed = (raw ?? '').trim();
  if (!trimmed) return '';

  const cleaned = trimmed.replace(ACCOUNT_HOLDER_PREFIX_REGEX, '').trim();
  if (!cleaned) return '';

  return `a.n. ${cleaned}`;
}

export interface GoogleCalendarUrlInput {
  title: string;
  date?: string | null;
  timeRange?: string | null;
  location?: string | null;
  details?: string | null;
}

interface ParsedDate {
  year: number;
  month: number;
  day: number;
}

interface ParsedTime {
  hour: number;
  minute: number;
}

function parseBaseDate(rawDate?: string | null): ParsedDate | null {
  const trimmed = (rawDate ?? '').trim();
  if (!trimmed) return null;

  let year: number;
  let month: number;
  let day: number;

  const isoMatch = trimmed.match(/(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);
  const compactMatch = !isoMatch ? trimmed.match(/^(\d{4})(\d{2})(\d{2})$/) : null;

  if (isoMatch) {
    year = Number(isoMatch[1]);
    month = Number(isoMatch[2]);
    day = Number(isoMatch[3]);
  } else if (compactMatch) {
    year = Number(compactMatch[1]);
    month = Number(compactMatch[2]);
    day = Number(compactMatch[3]);
  } else {
    const parsed = new Date(trimmed);
    if (Number.isNaN(parsed.getTime())) return null;
    year = parsed.getFullYear();
    month = parsed.getMonth() + 1;
    day = parsed.getDate();
  }

  if (month < 1 || month > 12 || day < 1 || day > 31) return null;

  // Verify calendar validity without local timezone or DST drift
  const check = new Date(Date.UTC(year, month - 1, day));
  if (
    check.getUTCFullYear() !== year ||
    check.getUTCMonth() !== month - 1 ||
    check.getUTCDate() !== day
  ) {
    return null;
  }

  return { year, month, day };
}

function formatYmd(date: ParsedDate): string {
  return (
    String(date.year).padStart(4, '0') +
    String(date.month).padStart(2, '0') +
    String(date.day).padStart(2, '0')
  );
}

function addDays(date: ParsedDate, days: number): ParsedDate {
  const shifted = new Date(Date.UTC(date.year, date.month - 1, date.day + days));
  return {
    year: shifted.getUTCFullYear(),
    month: shifted.getUTCMonth() + 1,
    day: shifted.getUTCDate(),
  };
}

function formatHms(time: ParsedTime): string {
  return `${String(time.hour).padStart(2, '0')}${String(time.minute).padStart(2, '0')}00`;
}

function extractValidTimes(timeRange: string): ParsedTime[] {
  const times: ParsedTime[] = [];
  for (const match of timeRange.matchAll(TIME_TOKEN_REGEX)) {
    const hour = Number(match[1]);
    const minute = Number(match[2]);
    if (
      Number.isInteger(hour) &&
      Number.isInteger(minute) &&
      hour >= 0 &&
      hour <= 23 &&
      minute >= 0 &&
      minute <= 59
    ) {
      times.push({ hour, minute });
    }
  }
  return times;
}

function detectIndonesiaTimezone(timeRange: string): string {
  const upper = timeRange.toUpperCase();
  // Check WITA before WIT so "WITA" never accidentally matches "WIT"
  if (/(?:^|[^A-Z])WITA(?![A-Z])/.test(upper)) return 'Asia/Makassar';
  if (/(?:^|[^A-Z])WIT(?![A-Z])/.test(upper)) return 'Asia/Jayapura';
  return 'Asia/Jakarta';
}

/**
 * Build a strictly formatted Google Calendar template URL.
 */
export function buildGoogleCalendarUrl({
  title,
  date,
  timeRange,
  location,
  details,
}: GoogleCalendarUrlInput): string {
  const baseDate = parseBaseDate(date);
  if (!baseDate) return '#';

  const safeTimeRange = (timeRange ?? '').trim();
  const times = safeTimeRange ? extractValidTimes(safeTimeRange) : [];

  let datesValue: string;
  if (times.length === 0) {
    datesValue = `${formatYmd(baseDate)}/${formatYmd(addDays(baseDate, 1))}`;
  } else {
    const start = times[0];
    let endDate = baseDate;
    let end: ParsedTime;

    if (times.length >= 2) {
      end = times[1];
      const startMinutes = start.hour * 60 + start.minute;
      const endMinutes = end.hour * 60 + end.minute;
      if (endMinutes < startMinutes) {
        endDate = addDays(baseDate, 1);
      }
    } else {
      const totalEndMinutes = start.hour * 60 + start.minute + 120;
      const dayOffset = Math.floor(totalEndMinutes / (24 * 60));
      endDate = dayOffset > 0 ? addDays(baseDate, dayOffset) : baseDate;
      end = {
        hour: Math.floor(totalEndMinutes / 60) % 24,
        minute: totalEndMinutes % 60,
      };
    }

    datesValue = `${formatYmd(baseDate)}T${formatHms(start)}/${formatYmd(endDate)}T${formatHms(end)}`;
  }

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title.trim(),
    dates: datesValue,
  });

  const cleanLocation = (location ?? '').trim();
  if (cleanLocation) {
    params.set('location', cleanLocation);
  }

  const cleanDetails = (details ?? '').trim();
  if (cleanDetails) {
    params.set('details', cleanDetails);
  }

  params.set('ctz', detectIndonesiaTimezone(safeTimeRange));

  const url = new URL('https://calendar.google.com/calendar/render');
  url.search = params.toString();
  return url.toString();
}
