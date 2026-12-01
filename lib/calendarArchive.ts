import type { CalendarEvent } from "./calendarEvent";
import { categorizeCalendarEvent, type CalendarCategory } from "./calendarCategory";
import type { PastEvent } from "./pastEvents";

/** One row in the "More from the club calendar" list (a single event or a recurring series). */
export interface CalendarArchiveItem {
	id: string;
	title: string;
	category: CalendarCategory;
	dateLabel: string;
	/** Years (YYYY) that have at least one session, for the year filter. */
	years: string[];
	sessions: number;
	location?: string;
	lastStart: number;
}

/**
 * Extra guard on top of lib/eventVisibility.ts (already applied by getPastCalendarEvents) for
 * admin entries and placeholders that don't belong in a public list of past events.
 */
const INTERNAL_TITLE = /\b(exec|executive|meeting|interview|busy|test|mhr)\b/i;

const TIME_ZONE = "America/Vancouver";

const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * The event's day (YYYY-MM-DD) in Vancouver. All-day entries come out of ical.js as midnight in
 * the server's time zone, so read those from the server's local date instead.
 */
function eventDay(event: CalendarEvent): string {
	const start = event.startDate;
	const duration = event.endDate.getTime() - start.getTime();
	const isAllDay =
		start.getHours() === 0 &&
		start.getMinutes() === 0 &&
		start.getSeconds() === 0 &&
		duration > 0 &&
		duration % DAY_MS === 0;

	if (isAllDay) {
		const month = String(start.getMonth() + 1).padStart(2, "0");
		const day = String(start.getDate()).padStart(2, "0");
		return `${start.getFullYear()}-${month}-${day}`;
	}

	return new Intl.DateTimeFormat("en-CA", {
		timeZone: TIME_ZONE,
		year: "numeric",
		month: "2-digit",
		day: "2-digit",
	}).format(start);
}

/** Formats a YYYY-MM-DD day without shifting it through a time zone. */
function formatDay(day: string, options: Intl.DateTimeFormatOptions): string {
	return new Date(`${day}T12:00:00Z`).toLocaleDateString("en-CA", { ...options, timeZone: "UTC" });
}

function shortLocation(location: string): string | undefined {
	const first = location.split(/\\?,/)[0]?.trim();
	if (!first || /^https?:\/\//i.test(first)) return undefined;
	return first;
}

/**
 * Turns past Google Calendar events into a compact archive list: drops internal entries and
 * anything already covered by an Instagram archive event on the same day, then collapses
 * recurring sessions with the same title into one row.
 */
export function buildCalendarArchive(
	events: CalendarEvent[],
	archived: PastEvent[]
): CalendarArchiveItem[] {
	const coveredDays = new Set(
		archived.flatMap((event) => [event.date, ...(event.sessions ?? []).map((s) => s.date)])
	);
	const groups = new Map<string, CalendarEvent[]>();

	for (const event of events) {
		const title = event.title.trim();
		if (!title || INTERNAL_TITLE.test(title)) continue;
		if (coveredDays.has(eventDay(event))) continue;

		const key = title.toLowerCase();
		groups.set(key, [...(groups.get(key) ?? []), event]);
	}

	const items: CalendarArchiveItem[] = [];

	for (const [key, sessions] of groups) {
		sessions.sort((a, b) => a.startDate.getTime() - b.startDate.getTime());
		const first = sessions[0];
		const last = sessions[sessions.length - 1];
		const firstDay = eventDay(first);
		const lastDay = eventDay(last);

		let dateLabel = formatDay(firstDay, { month: "short", day: "numeric", year: "numeric" });
		if (sessions.length > 1 && firstDay.slice(0, 7) === lastDay.slice(0, 7)) {
			dateLabel = formatDay(firstDay, { month: "short", year: "numeric" });
		} else if (sessions.length > 1) {
			const sameYear = firstDay.slice(0, 4) === lastDay.slice(0, 4);
			const start = formatDay(firstDay, {
				month: "short",
				...(sameYear ? {} : { year: "numeric" }),
			});
			dateLabel = `${start} – ${formatDay(lastDay, { month: "short", year: "numeric" })}`;
		}

		items.push({
			id: `calendar-${key.replace(/[^a-z0-9]+/g, "-")}-${first.startDate.getTime()}`,
			title: first.title.trim(),
			category: categorizeCalendarEvent(first.title, first.description),
			dateLabel,
			years: [...new Set(sessions.map((s) => eventDay(s).slice(0, 4)))],
			sessions: sessions.length,
			location: shortLocation(first.location),
			lastStart: last.startDate.getTime(),
		});
	}

	return items.sort((a, b) => b.lastStart - a.lastStart);
}
