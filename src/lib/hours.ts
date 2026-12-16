// Opening hours typed in the admin area, one line per day or group of days:
//   Mon-Fri 10:00-20:00
//   Sat 9am-9pm
//   Sun closed
// Lines that cannot be read are still shown as typed, but are left out of the
// "open now" status and of the data given to Google.

import { getLang, tr } from './i18n';

const DAY_NAMES = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
const SCHEMA_DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const SHORT_DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const SHORT_DAYS_FR = ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'];
const DAY_WORDS_FR: Record<string, string> = {
  sun: 'Dim', mon: 'Lun', tue: 'Mar', wed: 'Mer', thu: 'Jeu', fri: 'Ven', sat: 'Sam',
};
const TIME_ZONE = 'Asia/Manila';

export interface HoursRule {
  days: number[];
  /** Minutes after midnight, or null when closed. */
  opens: number | null;
  closes: number | null;
}

function dayIndex(word: string): number {
  const key = word.trim().toLowerCase().slice(0, 3);
  return DAY_NAMES.indexOf(key);
}

function parseDays(text: string): number[] | null {
  const clean = text.trim().toLowerCase();
  if (/^(daily|every ?day|mon(day)?\s*[-–—]\s*sun(day)?)$/.test(clean)) return [0, 1, 2, 3, 4, 5, 6];
  const days = new Set<number>();
  for (const part of clean.split(/[,&/]|\band\b/)) {
    if (!part.trim()) continue;
    const range = part.split(/\s*[-–—]\s*|\s+to\s+/);
    if (range.length === 2) {
      const from = dayIndex(range[0]);
      const to = dayIndex(range[1]);
      if (from < 0 || to < 0) return null;
      for (let day = from; ; day = (day + 1) % 7) {
        days.add(day);
        if (day === to) break;
      }
    } else {
      const day = dayIndex(part);
      if (day < 0) return null;
      days.add(day);
    }
  }
  return days.size ? [...days].sort() : null;
}

function parseTime(text: string): number | null {
  const match = text.trim().toLowerCase().match(/^(\d{1,2})(?:[:.h](\d{2}))?\s*(am|pm)?$/);
  if (!match) return null;
  let hours = Number(match[1]);
  const minutes = Number(match[2] ?? 0);
  if (match[3] === 'pm' && hours < 12) hours += 12;
  if (match[3] === 'am' && hours === 12) hours = 0;
  if (hours > 24 || minutes > 59) return null;
  return hours * 60 + minutes;
}

/** Splits a line into its days and its times, for display. */
export function splitHoursLine(line: string): { days: string; times: string } {
  const match = line.match(/^(.*?)\s+((?:\d|closed|close|ferm).*)$/i);
  return match ? { days: match[1], times: match[2] } : { days: line, times: '' };
}

export function parseHours(lines: readonly string[]): HoursRule[] {
  const rules: HoursRule[] = [];
  for (const line of lines) {
    const { days: dayText, times } = splitHoursLine(line.trim());
    const days = parseDays(dayText);
    if (!days) continue;
    if (/^(closed|close|ferm)/i.test(times)) {
      rules.push({ days, opens: null, closes: null });
      continue;
    }
    const range = times.split(/\s*[-–—]\s*|\s+to\s+/);
    if (range.length !== 2) continue;
    const opens = parseTime(range[0]);
    const closes = parseTime(range[1]);
    if (opens === null || closes === null) continue;
    rules.push({ days, opens, closes });
  }
  return rules;
}

function nowInManila(date: Date): { day: number; minutes: number } {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: TIME_ZONE,
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hourCycle: 'h23',
  }).formatToParts(date);
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? '';
  return { day: dayIndex(get('weekday')), minutes: Number(get('hour')) * 60 + Number(get('minute')) };
}

export function formatMinutes(minutes: number): string {
  const hours = Math.floor(minutes / 60) % 24;
  const rest = minutes % 60;
  if (getLang() === 'fr') return `${hours} h${rest ? ` ${String(rest).padStart(2, '0')}` : ''}`;
  const suffix = hours < 12 ? 'AM' : 'PM';
  const twelve = hours % 12 === 0 ? 12 : hours % 12;
  return `${twelve}${rest ? `:${String(rest).padStart(2, '0')}` : ''} ${suffix}`;
}

function ruleFor(rules: HoursRule[], day: number): HoursRule | undefined {
  // The last line wins, so "Sun closed" after "Daily 10-20" works.
  return [...rules].reverse().find((rule) => rule.days.includes(day));
}

export interface OpenStatus {
  open: boolean;
  label: string;
}

/** "Open now · closes 8 PM", or null when the hours cannot be read. */
export function openStatus(lines: readonly string[], date = new Date()): OpenStatus | null {
  const rules = parseHours(lines);
  if (rules.length === 0) return null;
  const { day, minutes } = nowInManila(date);
  const today = ruleFor(rules, day);
  if (today && today.opens !== null && today.closes !== null) {
    const closes = today.closes <= today.opens ? today.closes + 24 * 60 : today.closes;
    if (minutes >= today.opens && minutes < closes) {
      return { open: true, label: tr('Open now · closes {0}', formatMinutes(today.closes)) };
    }
    if (minutes < today.opens) {
      return { open: false, label: tr('Closed · opens {0}', formatMinutes(today.opens)) };
    }
  }
  for (let offset = 1; offset <= 7; offset += 1) {
    const next = (day + offset) % 7;
    const rule = ruleFor(rules, next);
    if (rule && rule.opens !== null) {
      const when = offset === 1 ? tr('tomorrow') : (getLang() === 'fr' ? SHORT_DAYS_FR : SHORT_DAYS)[next];
      return { open: false, label: tr('Closed · opens {0} {1}', when, formatMinutes(rule.opens)) };
    }
  }
  return { open: false, label: tr('Closed') };
}

function hhmm(minutes: number): string {
  const value = minutes % (24 * 60);
  return `${String(Math.floor(value / 60)).padStart(2, '0')}:${String(value % 60).padStart(2, '0')}`;
}

/** Opening hours in the schema.org form that Google reads. */
export function schemaOpeningHours(lines: readonly string[]) {
  return parseHours(lines)
    .filter((rule) => rule.opens !== null && rule.closes !== null)
    .map((rule) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: rule.days.map((day) => SCHEMA_DAYS[day]),
      opens: hhmm(rule.opens as number),
      closes: hhmm(rule.closes as number),
    }));
}

/** Opening hours as typed in English, with their day names and "closed" in French when needed. */
export function displayHours(text: string): string {
  if (getLang() !== 'fr') return text;
  return text
    .replace(/\b(daily|every ?day)\b/gi, 'Tous les jours')
    .replace(/\b(closed|close)\b/gi, 'Fermé')
    .replace(/\bto\b/gi, 'à')
    .replace(/\b(sun|mon|tue|wed|thu|fri|sat)[a-z]*\.?/gi, (word) => DAY_WORDS_FR[word.slice(0, 3).toLowerCase()] ?? word);
}
