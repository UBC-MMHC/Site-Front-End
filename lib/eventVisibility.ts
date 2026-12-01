import type { CalendarEvent } from "./calendarEvent";
import { extractInstagramPostUrl } from "./eventDescription";

/**
 * Which Google Calendar events are kept off the public website.
 *
 * The club's Google Calendar feed is public, and it also holds internal entries (exec meetings,
 * candidate interviews, partner calls with join links). lib/calendarEvent.ts applies this
 * filter, so it covers the events list, the month calendar, the home page and the past events page.
 *
 * The real fix is to keep internal events on a separate, private Google Calendar. This filter is
 * a safety net. Execs can adjust the rules below.
 *
 * An event is hidden when ANY of these match:
 *
 * 1. Its visibility is Private or Confidential (ICS CLASS:PRIVATE / CLASS:CONFIDENTIAL).
 *
 * 2. Its title matches one of HIDDEN_TITLE_PATTERNS:
 *    - "Exec meeting", "Weekly Executive Meeting"       → /\b(exec|executive)\s+meeting\b/i
 *    - "MMHC Interview x <name>", "MMHC <> X Interview"  → /\binterview/i
 *    - "Test Event", "test"                             → /^test\b/i
 *    - anything with "internal" in it                   → /\binternal\b/i
 *    - anything tagged "[private]"                      → /\[private\]/i
 *    - "Busy" (how Google publishes events whose visibility is set to Private, with no details)
 *                                                       → /^busy$/i
 *
 * 3. Its description or location has an online-meeting join link (Microsoft Teams, Zoom
 *    zoom.us/j/…, Google Meet), unless the description also has an Instagram post link. To show an
 *    online event publicly, add its Instagram post URL to the description.
 */

export const HIDDEN_CLASSIFICATIONS: readonly string[] = ["PRIVATE", "CONFIDENTIAL"];

export const HIDDEN_TITLE_PATTERNS: readonly RegExp[] = [
	/\b(exec|executive)\s+meeting\b/i,
	/\binterview/i,
	/^test\b/i,
	/\binternal\b/i,
	/\[private\]/i,
	/^busy$/i,
];

export const MEETING_LINK_PATTERN =
	/\b(?:teams\.microsoft\.com|teams\.live\.com|zoom\.us\/j\/|meet\.google\.com)/i;

type VisibilityFields = Pick<CalendarEvent, "title" | "description" | "location"> & {
	classification?: string;
};

/** Why an event is hidden from the public site, or null if it's shown. */
export function getHiddenReason(event: VisibilityFields): string | null {
	const classification = event.classification?.trim().toUpperCase();
	if (classification && HIDDEN_CLASSIFICATIONS.includes(classification)) {
		return `class ${classification}`;
	}

	const title = event.title.trim();
	const pattern = HIDDEN_TITLE_PATTERNS.find((p) => p.test(title));
	if (pattern) return `title ${pattern}`;

	const hasMeetingLink =
		MEETING_LINK_PATTERN.test(event.description) || MEETING_LINK_PATTERN.test(event.location);
	if (hasMeetingLink && !extractInstagramPostUrl(event.description)) {
		return "online meeting link";
	}

	return null;
}

export function isPublicEvent(event: VisibilityFields): boolean {
	return getHiddenReason(event) === null;
}
