import {
	ARCHIVE_ENTRIES,
	ARCHIVE_THEMES,
	type ArchiveEntry,
	type ArchivePrompt,
	type ArchiveTheme,
	type ArchiveType,
} from "@/app/events/archive/archiveData";

export interface NormalizedPrompt {
	text: string;
	context?: string;
	followUp?: string;
	group?: string;
}

export function normalizePrompt(prompt: ArchivePrompt): NormalizedPrompt {
	return typeof prompt === "string" ? { text: prompt } : prompt;
}

/** Text placed on the clipboard for a prompt. */
export function promptToClipboardText(prompt: NormalizedPrompt): string {
	const parts = [prompt.context, prompt.text, prompt.followUp && `Follow-up: ${prompt.followUp}`];
	return parts.filter(Boolean).join("\n\n");
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/** Parses YYYY-MM-DD as a calendar date (no timezone shifts between server and client). */
function parseIsoDate(iso: string) {
	const [y, m, d] = iso.split("-").map(Number);
	const weekday = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
	return { y, m, d, weekday };
}

export function formatSessionDate(entry: ArchiveEntry): string {
	if (!entry.date) return entry.term ? `${entry.year} · ${entry.term}` : entry.year;
	const { y, m, d, weekday } = parseIsoDate(entry.date);
	if (entry.dateApprox) return `${MONTHS[m - 1]} ${y}`;
	return `${WEEKDAYS[weekday]}, ${MONTHS[m - 1]} ${d}, ${y}`;
}

export function formatMonthYear(iso: string): string {
	const { y, m } = parseIsoDate(iso);
	return `${MONTHS[m - 1]} ${y}`;
}

export function slugify(value: string): string {
	return value
		.toLowerCase()
		.replace(/&/g, "")
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-|-$/g, "");
}

export const THEME_BY_SLUG: Record<string, ArchiveTheme> = Object.fromEntries(
	ARCHIVE_THEMES.map((theme) => [slugify(theme), theme])
);

/** "2025/26" <-> "2025-26" for URLs. */
export const yearToParam = (year: string) => year.replace("/", "-");
export const yearFromParam = (param: string) => param.replace("-", "/");

export const ARCHIVE_YEARS: string[] = Array.from(new Set(ARCHIVE_ENTRIES.map((e) => e.year))).sort(
	(a, b) => b.localeCompare(a)
);

export type TypeFilter = "all" | ArchiveType;

export interface ArchiveFilters {
	type: TypeFilter;
	year: string; // "all" or "2025/26"
	themes: ArchiveTheme[];
	query: string;
}

export const DEFAULT_FILTERS: ArchiveFilters = { type: "all", year: "all", themes: [], query: "" };

const TYPE_VALUES: TypeFilter[] = ["all", "discussion", "journaling", "book-talk"];

interface ParamReader {
	get(name: string): string | null;
}

export function filtersFromParams(params: ParamReader): ArchiveFilters {
	const typeParam = params.get("type");
	const type = TYPE_VALUES.includes(typeParam as TypeFilter) ? (typeParam as TypeFilter) : "all";
	const yearParam = params.get("year");
	const year =
		yearParam && ARCHIVE_YEARS.includes(yearFromParam(yearParam))
			? yearFromParam(yearParam)
			: "all";
	const themes = (params.get("theme") ?? "")
		.split(",")
		.map((slug) => THEME_BY_SLUG[slug.trim()])
		.filter((theme): theme is ArchiveTheme => Boolean(theme));
	return { type, year, themes, query: params.get("q") ?? "" };
}

export function filtersToSearch(filters: ArchiveFilters): string {
	const params = new URLSearchParams();
	if (filters.type !== "all") params.set("type", filters.type);
	if (filters.year !== "all") params.set("year", yearToParam(filters.year));
	if (filters.themes.length) params.set("theme", filters.themes.map(slugify).join(","));
	if (filters.query.trim()) params.set("q", filters.query.trim());
	const search = params.toString().replace(/%2C/g, ",");
	return search ? `?${search}` : "";
}

export function queryTerms(query: string): string[] {
	return query
		.toLowerCase()
		.split(/\s+/)
		.map((t) => t.trim())
		.filter((t) => t.length > 1);
}

function promptHaystack(prompt: NormalizedPrompt): string {
	return [prompt.group, prompt.context, prompt.text, prompt.followUp]
		.filter(Boolean)
		.join(" ")
		.toLowerCase();
}

export function promptMatches(prompt: NormalizedPrompt, terms: string[]): boolean {
	if (!terms.length) return false;
	const haystack = promptHaystack(prompt);
	return terms.some((t) => haystack.includes(t));
}

function entryHaystack(entry: ArchiveEntry): string {
	return [
		entry.title,
		entry.summary,
		entry.quote?.text,
		entry.quote?.attribution,
		...(entry.keyIdeas ?? []),
		...entry.themes,
		...entry.prompts.map((p) => promptHaystack(normalizePrompt(p))),
	]
		.filter(Boolean)
		.join(" ")
		.toLowerCase();
}

const HAYSTACKS = new Map(ARCHIVE_ENTRIES.map((e) => [e.slug, entryHaystack(e)]));

export function filterEntries(entries: ArchiveEntry[], filters: ArchiveFilters): ArchiveEntry[] {
	const terms = queryTerms(filters.query);
	return entries.filter((entry) => {
		if (filters.type !== "all" && entry.type !== filters.type) return false;
		if (filters.year !== "all" && entry.year !== filters.year) return false;
		if (filters.themes.length && !filters.themes.some((t) => entry.themes.includes(t)))
			return false;
		if (terms.length) {
			const haystack = HAYSTACKS.get(entry.slug) ?? entryHaystack(entry);
			if (!terms.every((t) => haystack.includes(t))) return false;
		}
		return true;
	});
}

/** Newest first; undated entries go last within their academic year. */
export function sortEntries(entries: ArchiveEntry[]): ArchiveEntry[] {
	return [...entries].sort((a, b) => {
		if (a.year !== b.year) return b.year.localeCompare(a.year);
		if (a.date && b.date) return b.date.localeCompare(a.date);
		return a.date ? -1 : b.date ? 1 : 0;
	});
}

export function escapeRegExp(value: string): string {
	return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export const TOTAL_PROMPTS = ARCHIVE_ENTRIES.reduce((sum, e) => sum + e.prompts.length, 0);
