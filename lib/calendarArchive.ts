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

function vancouverDay(date: Date): string {
	return new Intl.DateTimeFormat("en-CA", {
		timeZone: TIME_ZONE,
		year: "numeric",
		month: "2-digit",
		day: "2-digit",
	}).format(date);
}

function formatDay(date: Date): string {
	return date.toLocaleDateString("en-CA", {
		month: "short",
		day: "numeric",
		year: "numeric",
		timeZone: TIME_ZONE,
	});
}

function formatMonth(date: Date, withYear: boolean): string {
	return date.toLocaleDateString("en-CA", {
		month: "short",
		...(withYear ? { year: "numeric" } : {}),
		timeZone: TIME_ZONE,
	});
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
		if (coveredDays.has(vancouverDay(event.startDate))) continue;

		const key = title.toLowerCase();
		groups.set(key, [...(groups.get(key) ?? []), event]);
	}

	const items: CalendarArchiveItem[] = [];

	for (const [key, sessions] of groups) {
		sessions.sort((a, b) => a.startDate.getTime() - b.startDate.getTime());
		const first = sessions[0];
		const last = sessions[sessions.length - 1];
		const firstYear = vancouverDay(first.startDate).slice(0, 4);
		const lastYear = vancouverDay(last.startDate).slice(0, 4);

		let dateLabel = formatDay(first.startDate);
		if (sessions.length > 1) {
			dateLabel =
				firstYear === lastYear
					? `${formatMonth(first.startDate, false)} – ${formatMonth(last.startDate, true)}`
					: `${formatMonth(first.startDate, true)} – ${formatMonth(last.startDate, true)}`;
		}

		items.push({
			id: `calendar-${key.replace(/[^a-z0-9]+/g, "-")}-${first.startDate.getTime()}`,
			title: first.title.trim(),
			category: categorizeCalendarEvent(first.title, first.description),
			dateLabel,
			years: [...new Set(sessions.map((s) => vancouverDay(s.startDate).slice(0, 4)))],
			sessions: sessions.length,
			location: shortLocation(first.location),
			lastStart: last.startDate.getTime(),
		});
	}

	return items.sort((a, b) => b.lastStart - a.lastStart);
}
