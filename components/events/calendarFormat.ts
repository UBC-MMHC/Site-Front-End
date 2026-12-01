/** Date formatting for the month calendar. Event times use the viewer's local time zone (like the
 *  event cards); calendar-day labels are computed in UTC from year/month/day so they render the
 *  same on the server and the client. */

const LOCALE = "en-US";

const dayLabelFormat = new Intl.DateTimeFormat(LOCALE, {
	weekday: "long",
	month: "long",
	day: "numeric",
	year: "numeric",
	timeZone: "UTC",
});

const dayLabelNoYearFormat = new Intl.DateTimeFormat(LOCALE, {
	weekday: "long",
	month: "long",
	day: "numeric",
	timeZone: "UTC",
});

const monthLabelFormat = new Intl.DateTimeFormat(LOCALE, {
	month: "long",
	year: "numeric",
	timeZone: "UTC",
});

const monthNameFormat = new Intl.DateTimeFormat(LOCALE, { month: "long", timeZone: "UTC" });

/** "Tuesday, December 8, 2026" for a calendar day. */
export function formatCalendarDay(year: number, month: number, day: number, withYear = true) {
	const date = new Date(Date.UTC(year, month - 1, day));
	return (withYear ? dayLabelFormat : dayLabelNoYearFormat).format(date);
}

/** "December 2026" */
export function formatMonthLabel(year: number, month: number) {
	return monthLabelFormat.format(new Date(Date.UTC(year, month - 1, 1)));
}

/** "December" */
export function formatMonthName(year: number, month: number) {
	return monthNameFormat.format(new Date(Date.UTC(year, month - 1, 1)));
}

export function daysInMonth(year: number, month: number) {
	return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

/** 0 = Sunday */
export function weekdayOf(year: number, month: number, day: number) {
	return new Date(Date.UTC(year, month - 1, day)).getUTCDay();
}

/* ── Local-time formatting (client only) ───────────────────────────────────────────── */

const timeFormat = new Intl.DateTimeFormat(LOCALE, { hour: "numeric", minute: "2-digit" });
const hourFormat = new Intl.DateTimeFormat(LOCALE, { hour: "numeric" });
const shortDateFormat = new Intl.DateTimeFormat(LOCALE, {
	weekday: "short",
	month: "short",
	day: "numeric",
});
const longDateFormat = new Intl.DateTimeFormat(LOCALE, {
	weekday: "long",
	month: "long",
	day: "numeric",
	year: "numeric",
});
const rangeWithDateFormat = new Intl.DateTimeFormat(LOCALE, {
	weekday: "short",
	month: "short",
	day: "numeric",
	hour: "numeric",
	minute: "2-digit",
});

export function isSameLocalDay(a: Date, b: Date) {
	return (
		a.getFullYear() === b.getFullYear() &&
		a.getMonth() === b.getMonth() &&
		a.getDate() === b.getDate()
	);
}

/** Start time without ":00": "6 PM", "5:30 PM". */
export function formatShortTime(ms: number) {
	const date = new Date(ms);
	return date.getMinutes() === 0 ? hourFormat.format(date) : timeFormat.format(date);
}

/** Compact start time for the narrow grid chips: "6pm", "5:30pm". */
export function formatChipTime(ms: number) {
	return formatShortTime(ms).replace(
		/\s?([AP])\.?M\.?$/i,
		(_, ap: string) => `${ap.toLowerCase()}m`
	);
}

/** "5:30 – 7:15 PM", or with dates when the event ends on another day. */
export function formatTimeRange(startMs: number, endMs: number) {
	const start = new Date(startMs);
	const end = new Date(Math.max(endMs, startMs));
	// An event ending exactly at midnight belongs to the day it started.
	const endForDay = new Date(end.getTime() - 1);
	if (endMs <= startMs) return timeFormat.format(start);
	if (isSameLocalDay(start, endForDay)) return timeFormat.formatRange(start, end);
	return rangeWithDateFormat.formatRange(start, end);
}

/** "Tue, Dec 8" */
export function formatShortDate(ms: number) {
	return shortDateFormat.format(new Date(ms));
}

/** "Tuesday, December 8, 2026" */
export function formatLongDate(ms: number) {
	return longDateFormat.format(new Date(ms));
}
