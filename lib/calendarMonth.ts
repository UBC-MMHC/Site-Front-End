import { getFutureCalendarEvents } from "./calendarEvent";
import { getEventDescriptionParts } from "./eventDescription";
import { rruleToText } from "./rruleHelper";

/** The club's calendar time zone (X-WR-TIMEZONE of the Google Calendar feed). */
export const CLUB_TIME_ZONE = "America/Vancouver";

/** How far the month view can be paged from the current month. */
export const MONTH_VIEW_MONTHS_BACK = 12;
export const MONTH_VIEW_MONTHS_AHEAD = 12;

const DAY_MS = 1000 * 60 * 60 * 24;

export interface YearMonth {
	year: number;
	/** 1-12 */
	month: number;
}

/** One event occurrence, serialisable so it can be passed to the client calendar. */
export interface MonthCalendarEvent {
	id: string;
	title: string;
	startMs: number;
	endMs: number;
	location: string;
	/** Plain-text description with the Instagram link removed. */
	description: string;
	instagramUrl?: string;
	/** e.g. "Recurring weekly on Wednesdays" (empty for one-off events). */
	recurrence: string;
}

export function formatMonthParam({ year, month }: YearMonth): string {
	return `${year}-${String(month).padStart(2, "0")}`;
}

/** Parses "2026-12" (the `month` search param). Returns null for anything else. */
export function parseMonthParam(value: unknown): YearMonth | null {
	if (typeof value !== "string") return null;
	const match = /^(\d{4})-(0[1-9]|1[0-2])$/.exec(value.trim());
	if (!match) return null;
	return { year: Number(match[1]), month: Number(match[2]) };
}

export function addMonths({ year, month }: YearMonth, delta: number): YearMonth {
	const index = year * 12 + (month - 1) + delta;
	return { year: Math.floor(index / 12), month: (index % 12) + 1 };
}

/** Number of months from `a` to `b` (positive when `b` is later). */
export function monthsBetween(a: YearMonth, b: YearMonth): number {
	return b.year * 12 + b.month - (a.year * 12 + a.month);
}

/** The current month in the club's time zone. */
export function currentClubMonth(nowMs = Date.now()): YearMonth {
	const parts = new Intl.DateTimeFormat("en-CA", {
		timeZone: CLUB_TIME_ZONE,
		year: "numeric",
		month: "2-digit",
	}).formatToParts(new Date(nowMs));
	const year = Number(parts.find((p) => p.type === "year")?.value);
	const month = Number(parts.find((p) => p.type === "month")?.value);
	if (!year || !month) {
		const d = new Date(nowMs);
		return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1 };
	}
	return { year, month };
}

export interface ResolvedCalendarMonth {
	month: YearMonth;
	current: YearMonth;
	earliest: YearMonth;
	latest: YearMonth;
}

/** Picks the month to show from the `month` search param, clamped to the pageable range. */
export function resolveCalendarMonth(param: unknown, nowMs = Date.now()): ResolvedCalendarMonth {
	const current = currentClubMonth(nowMs);
	const earliest = addMonths(current, -MONTH_VIEW_MONTHS_BACK);
	const latest = addMonths(current, MONTH_VIEW_MONTHS_AHEAD);
	let month = parseMonthParam(param) ?? current;
	if (monthsBetween(earliest, month) < 0) month = earliest;
	if (monthsBetween(month, latest) < 0) month = latest;
	return { month, current, earliest, latest };
}

/**
 * Every event occurrence that could fall inside `month` in any time zone (the window is padded by
 * a day on each side; the client places events on days in the viewer's own time zone).
 *
 * Reuses getFutureCalendarEvents by moving its "now" to the start of the window, so events earlier
 * in the current month are included without changing the fetcher.
 */
export async function getMonthCalendarEvents(month: YearMonth): Promise<MonthCalendarEvent[]> {
	const windowStart = Date.UTC(month.year, month.month - 1, 1) - DAY_MS;
	const windowEnd = Date.UTC(month.year, month.month, 1) + DAY_MS;

	const events = await getFutureCalendarEvents(windowStart, {
		lookaheadMs: windowEnd - windowStart,
	});

	const seen = new Set<string>();
	const out: MonthCalendarEvent[] = [];
	for (const ev of events) {
		const startMs = ev.startDate.getTime();
		const endMs = ev.endDate.getTime();
		if (startMs >= windowEnd || endMs < windowStart) continue;

		let id = ev.id;
		for (let n = 2; seen.has(id); n++) id = `${ev.id}#${n}`;
		seen.add(id);

		const { text, instagramUrl } = getEventDescriptionParts(ev.description);
		out.push({
			id,
			title: ev.title.trim() || "Untitled event",
			startMs,
			endMs,
			location: ev.location.trim(),
			description: text,
			instagramUrl,
			recurrence:
				ev.isRecurring && ev.recurrenceRule
					? rruleToText(ev.recurrenceRule, clubWeekdayDate(startMs))
					: "",
		});
	}

	return out.sort((a, b) => a.startMs - b.startMs || a.endMs - b.endMs);
}

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/**
 * rruleToText infers the weekday of rules without BYDAY from `date.getDay()`, which uses the
 * server's time zone (UTC in production, so a 5:30 PM Thursday event reads as Friday). Return a
 * date whose local weekday matches the event's weekday in the club's time zone instead.
 */
function clubWeekdayDate(ms: number): Date {
	const weekday = new Intl.DateTimeFormat("en-US", {
		timeZone: CLUB_TIME_ZONE,
		weekday: "short",
	}).format(new Date(ms));
	const index = Math.max(0, WEEKDAYS.indexOf(weekday));
	// 2026-01-04 is a Sunday.
	return new Date(2026, 0, 4 + index, 12);
}
