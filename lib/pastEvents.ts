export const EVENT_CATEGORIES = [
	"Outdoor Adventures",
	"Sports & Fitness",
	"Discussions & Wellness",
	"Socials & Community",
	"Study & Academic Support",
] as const;

export type EventCategory = (typeof EVENT_CATEGORIES)[number];

export interface PastEventPhoto {
	src: string;
	width: number;
	height: number;
	alt: string;
}

export interface PastEvent {
	/** URL slug, used for /events/past/<id> */
	id: string;
	title: string;
	/** YYYY-MM-DD in Vancouver time */
	date: string;
	/** For a series of sessions (a term of discussions, summer runs): the last date, YYYY-MM-DD. */
	endDate?: string;
	/**
	 * "event": the date is the event date stated in the caption or club calendar.
	 * "post": no event date was stated, so this is the date of the Instagram post.
	 */
	dateSource: "event" | "post";
	category: EventCategory;
	/** One to three sentences, written from the Instagram caption. */
	description: string;
	location?: string;
	/** Clubs or organisations the event was run with. */
	partners?: string[];
	photos: PastEventPhoto[];
	/** Instagram posts about this event, newest first. */
	instagramUrls: string[];
	/** Instagram reel to embed on the detail page (shortcode plus a local poster frame). */
	reel?: { shortcode: string; poster?: string };
	/** For recurring series (e.g. a term of weekly discussions): each session's date and topic. */
	sessions?: { date: string; title: string; instagramUrl?: string }[];
	/**
	 * Where to find this series' prompts on the Discussions & Journaling page.
	 * Set `year` when the series is archived; use `note` when it is not.
	 */
	discussionArchive?: { year?: string; note?: string };
}

function toDate(date: string): Date {
	return new Date(`${date}T12:00:00`);
}

export function formatEventDate(date: string, month: "long" | "short" = "long"): string {
	return toDate(date).toLocaleDateString("en-CA", {
		month,
		day: "numeric",
		year: "numeric",
		timeZone: "America/Vancouver",
	});
}

/** "October 20, 2026" for a single event, "Sep 13 – Nov 29, 2023" for a series. */
export function formatEventDates(event: Pick<PastEvent, "date" | "endDate">): string {
	if (!event.endDate) return formatEventDate(event.date);
	const sameYear = event.date.slice(0, 4) === event.endDate.slice(0, 4);
	const start = toDate(event.date).toLocaleDateString("en-CA", {
		month: "short",
		day: "numeric",
		...(sameYear ? {} : { year: "numeric" }),
		timeZone: "America/Vancouver",
	});
	return `${start} – ${formatEventDate(event.endDate, "short")}`;
}
