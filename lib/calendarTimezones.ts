import ICAL from "ical.js";

/**
 * Complete VTIMEZONE definitions that replace the ones embedded in the Google Calendar feed.
 *
 * Why: Google exports a VTIMEZONE that only describes the zone's *current* rule. Since BC moved to
 * permanent UTC-7 (1 Nov 2026), the feed's America/Vancouver block is a single fixed -07:00 offset
 * with no daylight-saving history. ical.js prefers the definition embedded in the feed, so every
 * wall-clock time in Vancouver time (most recurring events) was converted with -07:00, which puts
 * events that happened during PST (UTC-8, e.g. Nov 2025 to 8 Mar 2026) one hour early.
 *
 * The definitions are written out here rather than taken from the runtime's Intl time zone data,
 * because Node's bundled tz data can predate the 2026 BC change.
 */
const COMPLETE_VTIMEZONES: Record<string, string> = {
	// US/Canada daylight saving rules from 2007 (2nd Sunday of March to 1st Sunday of November).
	// The last change is the switch to UTC-7 on 8 Mar 2026; there is no fall-back in Nov 2026, so
	// UTC-7 applies from then on.
	"America/Vancouver": [
		"BEGIN:VTIMEZONE",
		"TZID:America/Vancouver",
		"BEGIN:STANDARD",
		"DTSTART:20071104T020000",
		"RRULE:FREQ=YEARLY;BYMONTH=11;BYDAY=1SU;UNTIL=20251102T090000Z",
		"TZOFFSETFROM:-0700",
		"TZOFFSETTO:-0800",
		"TZNAME:PST",
		"END:STANDARD",
		"BEGIN:DAYLIGHT",
		"DTSTART:20070311T020000",
		"RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=2SU;UNTIL=20260308T100000Z",
		"TZOFFSETFROM:-0800",
		"TZOFFSETTO:-0700",
		"TZNAME:PDT",
		"END:DAYLIGHT",
		"END:VTIMEZONE",
	].join("\r\n"),
};

/** Swaps the feed's VTIMEZONEs for the complete definitions above. Call before reading events. */
export function withCompleteTimezones(vcalendar: ICAL.Component): ICAL.Component {
	for (const vtimezone of vcalendar.getAllSubcomponents("vtimezone")) {
		const definition = COMPLETE_VTIMEZONES[String(vtimezone.getFirstPropertyValue("tzid"))];
		if (!definition) continue;
		vcalendar.removeSubcomponent(vtimezone);
		vcalendar.addSubcomponent(new ICAL.Component(ICAL.parse(definition)));
	}
	return vcalendar;
}
