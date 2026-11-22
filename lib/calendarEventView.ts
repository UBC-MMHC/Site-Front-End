import type { CalendarEvent } from "./calendarEvent";
import { combineRRules } from "./rruleHelper";

export interface CalendarEventView {
	id: string;
	unix: number;
	startUnix: number;
	endUnix: number;
	title: string;
	location: string;
	description: string;
	imageUrl?: string;
	isRecurring: boolean;
	recurrenceString: string;
	featured: boolean;
}

interface BuildCalendarEventViewsOptions {
	groupRecurring?: boolean;
}

function extractImageUrl(description: string): string | undefined {
	const match = description.match(/^\s*IMAGE:\s*(https?:\/\/[^\s<>]+)/im);

	if (!match) return undefined;

	try {
		const url = new URL(match[1]);

		if (url.protocol !== "https:" && url.protocol !== "http:") {
			return undefined;
		}

		return url.toString();
	} catch {
		return undefined;
	}
}

function createEventView(event: CalendarEvent): CalendarEventView {
	return {
		id: event.id,
		unix: event.startDate.getTime(),
		startUnix: event.startDate.getTime(),
		endUnix: event.endDate.getTime(),
		title: event.title,
		location: event.location,
		description: event.description,
		imageUrl: extractImageUrl(event.description),
		isRecurring: event.isRecurring,
		recurrenceString: "",
		featured: event.description.includes("FEATURED"),
	};
}

export function buildCalendarEventViews(
	events: CalendarEvent[],
	options: BuildCalendarEventViewsOptions = {}
): CalendarEventView[] {
	const { groupRecurring = true } = options;

	if (!groupRecurring) {
		return events.map(createEventView).sort((a, b) => b.unix - a.unix);
	}

	const nonRecurring: CalendarEvent[] = [];
	const recurringByTitle = new Map<string, CalendarEvent[]>();

	for (const event of events) {
		if (!event.isRecurring) {
			nonRecurring.push(event);
		} else {
			const title = event.title.trim();

			if (!recurringByTitle.has(title)) {
				recurringByTitle.set(title, []);
			}

			recurringByTitle.get(title)!.push(event);
		}
	}

	const views: CalendarEventView[] = [];

	for (const event of nonRecurring) {
		views.push(createEventView(event));
	}

	for (const [title, eventsWithTitle] of recurringByTitle) {
		eventsWithTitle.sort((a, b) => a.startDate.getTime() - b.startDate.getTime());

		const earliest = eventsWithTitle[0];

		const uniqueRules: string[] = [];
		const startDates: Date[] = [];
		const seenRules = new Set<string>();

		for (const event of eventsWithTitle) {
			if (event.recurrenceRule && !seenRules.has(event.recurrenceRule)) {
				seenRules.add(event.recurrenceRule);
				uniqueRules.push(event.recurrenceRule);
				startDates.push(event.startDate);
			}
		}

		const combinedRecurrence = combineRRules(uniqueRules, startDates);

		views.push({
			...createEventView(earliest),
			title,
			isRecurring: true,
			recurrenceString: combinedRecurrence,
		});
	}

	views.sort((a, b) => a.unix - b.unix);

	return views;
}
