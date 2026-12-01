import { getFutureCalendarEvents } from "@/lib/calendarEvent";

const DAY_MS = 1000 * 60 * 60 * 24;
const EVENT_NAME_MAX = 200;

export interface FeedbackEventOption {
	/** Sent to the API as eventName. */
	value: string;
	label: string;
}

/**
 * Recent past events from the club calendar, newest first, for the feedback form's event picker.
 * Reuses getFutureCalendarEvents by starting its window `lookbackDays` ago. Returns [] when the
 * calendar is unavailable so the form still works with "Other / not listed".
 */
export async function getRecentEventOptions(
	now = Date.now(),
	{ lookbackDays = 90, limit = 12 }: { lookbackDays?: number; limit?: number } = {}
): Promise<FeedbackEventOption[]> {
	try {
		const windowMs = lookbackDays * DAY_MS;
		const events = await getFutureCalendarEvents(now - windowMs, { lookaheadMs: windowMs });

		const past = events
			.filter((e) => e.startDate.getTime() <= now && e.title.trim())
			.sort((a, b) => b.startDate.getTime() - a.startDate.getTime());

		const seen = new Set<string>();
		const options: FeedbackEventOption[] = [];
		for (const event of past) {
			const date = event.startDate.toLocaleDateString("en-CA", {
				month: "short",
				day: "numeric",
				timeZone: "America/Vancouver",
			});
			const label = `${event.title.trim()} (${date})`.slice(0, EVENT_NAME_MAX);
			if (seen.has(label)) continue;
			seen.add(label);
			options.push({ value: label, label });
			if (options.length >= limit) break;
		}
		return options;
	} catch {
		return [];
	}
}
