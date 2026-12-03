import ICAL from "ical.js";
import { withCompleteTimezones } from "./calendarTimezones";
import { isPublicEvent } from "./eventVisibility";

export interface CalendarEvent {
	id: string;
	title: string;
	startDate: Date;
	endDate: Date;
	location: string;
	description: string;
	isRecurring: boolean;
	recurrenceRule: string;
	/** ICS CLASS (PUBLIC / PRIVATE / CONFIDENTIAL), used by lib/eventVisibility.ts */
	classification?: string;
}

interface GetEventsOpts {
	/** How far ahead to expand events (ms). Default: 180 days */
	lookaheadMs?: number;
	/** Maximum number of returned occurrences */
	maxOccurrences?: number;
	/** How far back to retrieve completed events (ms). Default: 2 years */
	lookbackMs?: number;
}

const DAY_MS = 1000 * 60 * 60 * 24;

export async function getFutureCalendarEvents(
	now = Date.now(),
	opts: GetEventsOpts = {}
): Promise<CalendarEvent[]> {
	const lookaheadMs = opts.lookaheadMs ?? DAY_MS * 180;

	const events = await getCalendarEventsInWindow(
		now,
		now + lookaheadMs,
		opts.maxOccurrences ?? 1000
	);

	return events
		.filter((event) => event.endDate.getTime() >= now)
		.sort((a, b) => a.startDate.getTime() - b.startDate.getTime());
}

export async function getPastCalendarEvents(
	now = Date.now(),
	opts: GetEventsOpts = {}
): Promise<CalendarEvent[]> {
	const lookbackMs = opts.lookbackMs ?? DAY_MS * 730;

	const events = await getCalendarEventsInWindow(
		now - lookbackMs,
		now,
		opts.maxOccurrences ?? 1000
	);

	return events
		.filter((event) => event.endDate.getTime() < now)
		.sort((a, b) => b.startDate.getTime() - a.startDate.getTime());
}

async function getCalendarEventsInWindow(
	windowStartMs: number,
	windowEndMs: number,
	maxOccurrences: number
): Promise<CalendarEvent[]> {
	const icsUrl = process.env.ICS_URL;

	if (!icsUrl) {
		console.warn("ICS_URL environment variable is not set");
		return [];
	}

	const response = await fetch(icsUrl, {
		next: { revalidate: 60 },
	});

	if (!response.ok) {
		throw new Error("Upstream calendar fetch failed");
	}

	const text = await response.text();

	const vcalendar = withCompleteTimezones(new ICAL.Component(ICAL.parse(text)));
	const vevents = vcalendar.getAllSubcomponents("vevent");

	const eventsByUid = new Map<
		string,
		{
			main: ICAL.Component | null;
			exceptions: ICAL.Component[];
		}
	>();

	for (const ve of vevents) {
		try {
			const event = new ICAL.Event(ve);
			const uid = event.uid || cryptoRandomId();

			if (!eventsByUid.has(uid)) {
				eventsByUid.set(uid, {
					main: null,
					exceptions: [],
				});
			}

			const group = eventsByUid.get(uid)!;

			if (event.isRecurrenceException()) {
				group.exceptions.push(ve);
			} else if (group.main === null) {
				group.main = ve;
			} else {
				const existingStamp = getEventTimestamp(group.main);

				const newStamp = getEventTimestamp(ve);

				if (newStamp > existingStamp) {
					group.main = ve;
				}
			}
		} catch {
			continue;
		}
	}

	const out: CalendarEvent[] = [];

	for (const [uid, group] of eventsByUid) {
		if (!group.main) continue;

		try {
			const event = new ICAL.Event(group.main);

			for (const exceptionVe of group.exceptions) {
				try {
					event.relateException(new ICAL.Event(exceptionVe));
				} catch {
					continue;
				}
			}

			if (!event.startDate || !event.endDate) {
				continue;
			}

			if (!event.isRecurring()) {
				const start = event.startDate.toJSDate();
				const end = event.endDate.toJSDate();

				if (end.getTime() < windowStartMs || start.getTime() > windowEndMs) {
					continue;
				}

				if (group.main.getFirstPropertyValue("status") === "CANCELLED") {
					continue;
				}

				out.push({
					id: uid,
					title: event.summary || "",
					startDate: start,
					endDate: end,
					location: event.location || "",
					description: event.description || "",
					isRecurring: false,
					recurrenceRule: "",
					classification: String(group.main.getFirstPropertyValue("class") ?? ""),
				});

				continue;
			}

			const iterator = event.iterator();
			let occurrenceStart = iterator.next();
			let includedCount = 0;
			let scannedCount = 0;

			const maxScanned = 50000;

			while (occurrenceStart && includedCount < maxOccurrences && scannedCount < maxScanned) {
				scannedCount++;

				const originalStart = occurrenceStart.toJSDate();

				if (originalStart.getTime() > windowEndMs) {
					break;
				}

				try {
					const details = event.getOccurrenceDetails(occurrenceStart);

					const occurrenceEvent = details.item;

					const start = details.startDate.toJSDate();

					const end = details.endDate.toJSDate();

					const isCancelled =
						occurrenceEvent.component.getFirstPropertyValue("status") === "CANCELLED";

					if (!isCancelled && end.getTime() >= windowStartMs && start.getTime() <= windowEndMs) {
						out.push({
							id: `${uid}-${occurrenceStart.toUnixTime()}`,
							title: occurrenceEvent.summary || "",
							startDate: start,
							endDate: end,
							location: occurrenceEvent.location || "",
							description: occurrenceEvent.description || "",
							isRecurring: true,
							recurrenceRule: getRRuleString(group.main),
							classification: String(
								occurrenceEvent.component.getFirstPropertyValue("class") ?? ""
							),
						});

						includedCount++;
					}
				} catch {
					// Skip malformed occurrences
				}

				occurrenceStart = iterator.next();
			}
		} catch {
			continue;
		}
	}

	// Internal entries (exec meetings, interviews, calls) never reach the site, past or future.
	return out.filter(isPublicEvent);
}

function getRRuleString(vevent: ICAL.Component): string {
	try {
		const property = vevent.getFirstProperty("rrule");

		if (!property) return "";

		const recurrence = property.getFirstValue() as ICAL.Recur | undefined;

		if (!recurrence || typeof recurrence.toString !== "function") {
			return "";
		}

		return recurrence.toString();
	} catch {
		return "";
	}
}

function cryptoRandomId(): string {
	if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
		return crypto.randomUUID();
	}

	return "evt_" + Math.random().toString(36).slice(2);
}

function getEventTimestamp(ve: ICAL.Component): number {
	try {
		const lastModified = ve.getFirstPropertyValue("last-modified") as ICAL.Time | undefined;

		if (lastModified) {
			return lastModified.toUnixTime();
		}

		const dtstamp = ve.getFirstPropertyValue("dtstamp") as ICAL.Time | undefined;

		if (dtstamp) {
			return dtstamp.toUnixTime();
		}
	} catch {
		// Ignore invalid timestamps
	}

	return 0;
}

/** Whether the calendar has anything coming up; assumes yes if it can't be reached. */
export async function hasUpcomingEvents(): Promise<boolean> {
	try {
		return (await getFutureCalendarEvents()).length > 0;
	} catch {
		return true;
	}
}
