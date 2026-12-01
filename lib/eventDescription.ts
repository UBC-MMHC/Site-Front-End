/**
 * Helpers for turning a Google Calendar event description into something we can show on the
 * site, plus the outbound links each event gets (Instagram post, Google Maps, Add to Calendar).
 *
 * Instagram convention for execs: paste the event's Instagram post (or reel) URL anywhere in the
 * Google Calendar event description. The first one found becomes the "View on Instagram" button
 * and is removed from the description text shown on the site.
 */

/** Matches instagram.com/p/<code>, /reel/<code>, /reels/<code>, /tv/<code>, optionally with a
 *  leading username segment (instagram.com/ubcmmhc/p/<code>) and a trailing query string. */
const INSTAGRAM_POST_SOURCE = String.raw`https?:\/\/(?:www\.)?instagram\.com\/(?:[A-Za-z0-9._]+\/)?(?:p|reels?|tv)\/([A-Za-z0-9_-]+)\/?(?:\?[^\s"'<>]*)?`;

/** Optional "Instagram:" / "IG post -" style label written just before the URL. */
const INSTAGRAM_LABEL_SOURCE = String.raw`(?:\b(?:instagram|insta|ig)(?:\s+(?:post|link|reel))?\s*[:\-–—]\s*)?`;

const NAMED_ENTITIES: Record<string, string> = {
	amp: "&",
	lt: "<",
	gt: ">",
	quot: '"',
	apos: "'",
	nbsp: " ",
	ndash: "–",
	mdash: "—",
	hellip: "…",
	rsquo: "’",
	lsquo: "‘",
	rdquo: "”",
	ldquo: "“",
};

function decodeEntities(text: string): string {
	return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, entity: string) => {
		if (entity[0] === "#") {
			const code =
				entity[1] === "x" || entity[1] === "X"
					? Number.parseInt(entity.slice(2), 16)
					: Number.parseInt(entity.slice(1), 10);
			return Number.isFinite(code) ? String.fromCodePoint(code) : match;
		}
		return NAMED_ENTITIES[entity.toLowerCase()] ?? match;
	});
}

/**
 * Google Calendar stores rich-text descriptions as HTML (<br>, <p>, <ul><li>, <b>, <a href>).
 * Convert that to plain text with line breaks so it can be rendered safely as text.
 * Only real tags are removed, so plain-text descriptions like "Need help?<https://…>" survive.
 */
export function descriptionToPlainText(raw: string): string {
	if (!raw) return "";
	const text = raw
		.replace(/\r\n?/g, "\n")
		.replace(/<br\s*\/?>/gi, "\n")
		.replace(/<li\b[^>]*>/gi, "\n• ")
		.replace(/<\/(?:p|div|li|ul|ol|h[1-6])>/gi, "\n")
		.replace(/<\/?[a-z][a-z0-9]*(?:\s[^<>]*)?\/?>/gi, "");

	return tidyLines(decodeEntities(text));
}

function tidyLines(text: string): string {
	return text
		.split("\n")
		.map((line) => line.replace(/[ \t ]+/g, " ").trim())
		.join("\n")
		.replace(/\n{2,}(?=• )/g, "\n")
		.replace(/\n{3,}/g, "\n\n")
		.trim();
}

/** First Instagram post/reel URL in the description (raw HTML or plain text), normalised. */
export function extractInstagramPostUrl(raw: string): string | undefined {
	if (!raw) return undefined;
	const haystack = decodeEntities(raw);
	const match = new RegExp(INSTAGRAM_POST_SOURCE, "i").exec(haystack);
	if (!match) return undefined;
	const path = match[0].replace(/^https?:\/\/(?:www\.)?instagram\.com\//i, "").split("?")[0];
	return `https://www.instagram.com/${path.endsWith("/") ? path : `${path}/`}`;
}

export interface EventDescriptionParts {
	/** Plain-text description with the Instagram URL (and an "Instagram:" label before it) removed. */
	text: string;
	/** Link to the event's Instagram post, if the description contains one. */
	instagramUrl?: string;
}

export function getEventDescriptionParts(raw: string): EventDescriptionParts {
	const instagramUrl = extractInstagramPostUrl(raw);
	let text = descriptionToPlainText(raw);

	if (instagramUrl) {
		const code = new RegExp(INSTAGRAM_POST_SOURCE, "i").exec(instagramUrl)?.[1];
		const anyLinkToPost = new RegExp(INSTAGRAM_LABEL_SOURCE + INSTAGRAM_POST_SOURCE, "gi");
		text = tidyLines(
			text.replace(anyLinkToPost, (match, matchedCode: string) =>
				matchedCode === code ? "" : match
			)
		);
	}

	return { text, instagramUrl };
}

export function isWebUrl(value: string): boolean {
	return /^https?:\/\/\S+$/i.test(value.trim());
}

/** Google Maps search link for a physical location (skips URLs such as Zoom links). */
export function googleMapsUrl(location: string): string | undefined {
	const trimmed = location.trim();
	if (!trimmed || isWebUrl(trimmed)) return undefined;
	return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(trimmed)}`;
}

function toGoogleCalendarDate(ms: number): string {
	return new Date(ms)
		.toISOString()
		.replace(/[-:]/g, "")
		.replace(/\.\d{3}/, "");
}

/** "Add to Google Calendar" link that pre-fills a new event in the viewer's own calendar. */
export function googleCalendarEventUrl(event: {
	title: string;
	startMs: number;
	endMs: number;
	location?: string;
	description?: string;
	instagramUrl?: string;
}): string {
	const details = [
		event.description?.trim(),
		event.instagramUrl && `Instagram: ${event.instagramUrl}`,
	]
		.filter(Boolean)
		.join("\n\n");
	const params = new URLSearchParams({ action: "TEMPLATE", text: event.title });
	if (details) params.set("details", details);
	if (event.location?.trim()) params.set("location", event.location.trim());
	const dates = `${toGoogleCalendarDate(event.startMs)}/${toGoogleCalendarDate(event.endMs)}`;
	return `https://calendar.google.com/calendar/render?${params.toString()}&dates=${dates}`;
}
