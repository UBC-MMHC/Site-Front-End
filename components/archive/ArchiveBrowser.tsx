"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ChevronDown, Copy, RefreshCw, Search, SearchX, Shuffle, X } from "lucide-react";
import { discussionArchiveYearId } from "@/lib/discussionArchive";
import {
	ARCHIVE_ENTRIES,
	ARCHIVE_THEMES,
	ARCHIVE_TYPE_LABELS,
	type ArchiveEntry,
	type ArchiveTheme,
	type ArchiveType,
} from "@/app/events/archive/archiveData";
import { dashedEmpty, surfaceCard, textHeading, textMuted, textSubtle } from "@/lib/theme";
import ArchiveCard from "./ArchiveCard";
import { TYPE_STYLES, TypeIcon, countAlignment, focusRing } from "./ArchiveUi";
import {
	ARCHIVE_YEARS,
	DEFAULT_FILTERS,
	filterEntries,
	filtersFromParams,
	filtersToSearch,
	formatMonthYear,
	normalizePrompt,
	promptToClipboardText,
	sortEntries,
	type ArchiveFilters,
	type NormalizedPrompt,
	type TypeFilter,
} from "./archiveUtils";

const TYPE_OPTIONS: { value: TypeFilter; label: string }[] = [
	{ value: "all", label: "All" },
	{ value: "discussion", label: ARCHIVE_TYPE_LABELS.discussion.plural },
	{ value: "journaling", label: ARCHIVE_TYPE_LABELS.journaling.plural },
	{ value: "book-talk", label: ARCHIVE_TYPE_LABELS["book-talk"].plural },
];

/** Counts per type and theme, each ignoring its own facet so the numbers show what a click would give. */
function facetCounts(filters: ArchiveFilters) {
	const byType = filterEntries(ARCHIVE_ENTRIES, { ...filters, type: "all" });
	const byTheme = filterEntries(ARCHIVE_ENTRIES, { ...filters, themes: [] });
	const types: Record<TypeFilter, number> = {
		all: byType.length,
		discussion: byType.filter((e) => e.type === "discussion").length,
		journaling: byType.filter((e) => e.type === "journaling").length,
		"book-talk": byType.filter((e) => e.type === "book-talk").length,
	};
	const themes = Object.fromEntries(
		ARCHIVE_THEMES.map((theme) => [theme, byTheme.filter((e) => e.themes.includes(theme)).length])
	) as Record<ArchiveTheme, number>;
	return { types, themes };
}

interface DrawnPrompt {
	entry: ArchiveEntry;
	prompt: NormalizedPrompt;
	key: string;
}

async function copyText(text: string): Promise<boolean> {
	try {
		await navigator.clipboard.writeText(text);
		return true;
	} catch {
		// Fallback for browsers/contexts without the async clipboard API.
		try {
			const textarea = document.createElement("textarea");
			textarea.value = text;
			textarea.setAttribute("readonly", "");
			textarea.style.position = "fixed";
			textarea.style.opacity = "0";
			document.body.appendChild(textarea);
			textarea.select();
			const ok = document.execCommand("copy");
			document.body.removeChild(textarea);
			return ok;
		} catch {
			return false;
		}
	}
}

/** Reads the initial filters from the URL. Wrap in <Suspense>. */
export function ArchiveBrowserFromUrl() {
	const searchParams = useSearchParams();
	const [initial] = useState(() => filtersFromParams(searchParams));
	return <ArchiveBrowser initial={initial} />;
}

export default function ArchiveBrowser({
	initial = DEFAULT_FILTERS,
}: {
	initial?: ArchiveFilters;
}) {
	const [filters, setFilters] = useState<ArchiveFilters>(initial);
	const [toast, setToast] = useState<{ id: number; message: string } | null>(null);
	const [drawn, setDrawn] = useState<DrawnPrompt | null>(null);
	const toastTimer = useRef<number | undefined>(undefined);
	const drawnRef = useRef<HTMLDivElement>(null);

	const results = useMemo(() => sortEntries(filterEntries(ARCHIVE_ENTRIES, filters)), [filters]);
	const counts = useMemo(() => facetCounts(filters), [filters]);
	const groups = useMemo(() => {
		const byYear = new Map<string, ArchiveEntry[]>();
		for (const entry of results) {
			byYear.set(entry.year, [...(byYear.get(entry.year) ?? []), entry]);
		}
		return Array.from(byYear.entries());
	}, [results]);

	const isFiltered =
		filters.type !== "all" ||
		filters.year !== "all" ||
		filters.themes.length > 0 ||
		filters.query.trim() !== "";

	// Keep the URL shareable (?type=journaling&theme=purpose&q=...).
	useEffect(() => {
		const search = filtersToSearch(filters);
		if (search !== window.location.search && !(search === "" && window.location.search === "?")) {
			window.history.replaceState(window.history.state, "", `${window.location.pathname}${search}`);
		}
	}, [filters]);

	useEffect(() => () => window.clearTimeout(toastTimer.current), []);

	const update = (patch: Partial<ArchiveFilters>) => setFilters((f) => ({ ...f, ...patch }));

	const toggleTheme = useCallback((theme: ArchiveTheme) => {
		setFilters((f) => ({
			...f,
			themes: f.themes.includes(theme) ? f.themes.filter((t) => t !== theme) : [...f.themes, theme],
		}));
	}, []);

	const showToast = useCallback((message: string) => {
		window.clearTimeout(toastTimer.current);
		setToast({ id: Date.now(), message });
		toastTimer.current = window.setTimeout(() => setToast(null), 2400);
	}, []);

	const handleCopy = useCallback(
		async (prompt: NormalizedPrompt) => {
			const ok = await copyText(promptToClipboardText(prompt));
			showToast(ok ? "Prompt copied to clipboard" : "Couldn't copy. Select the text to copy it.");
			return ok;
		},
		[showToast]
	);

	const drawPrompt = () => {
		const pool = (results.length ? results : ARCHIVE_ENTRIES).flatMap((entry) =>
			entry.prompts.map((p, i) => ({
				entry,
				prompt: normalizePrompt(p),
				key: `${entry.slug}-${i}`,
			}))
		);
		if (!pool.length) return;
		const options = pool.length > 1 ? pool.filter((p) => p.key !== drawn?.key) : pool;
		const next = options[Math.floor(Math.random() * options.length)];
		setDrawn(next);
		requestAnimationFrame(() => drawnRef.current?.focus());
	};

	const resultLabel = `${results.length} ${results.length === 1 ? "session" : "sessions"}`;

	return (
		<div className="space-y-10">
			{/* ── Filters ─────────────────────────────────────────────── */}
			<section aria-label="Filter the archive" className={`${surfaceCard} p-4 sm:p-6`}>
				<div className="flex flex-col gap-4 lg:flex-row lg:items-end">
					<div className="min-w-0 flex-1">
						<label
							htmlFor="archive-search"
							className={`mb-1.5 block text-xs font-semibold tracking-[0.14em] uppercase ${textSubtle}`}
						>
							Search
						</label>
						<div className="relative">
							<Search
								className="text-fg-muted pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2"
								aria-hidden
							/>
							<input
								id="archive-search"
								type="search"
								value={filters.query}
								onChange={(e) => update({ query: e.target.value })}
								placeholder="Search prompts and topics"
								autoComplete="off"
								className="border-border bg-page text-page-fg placeholder:text-fg-muted/80 focus:border-theme-focus focus:ring-theme-focus/25 h-11 w-full rounded-full border pr-10 pl-10 text-sm transition-shadow outline-none focus:ring-2 [&::-webkit-search-cancel-button]:hidden"
							/>
							{filters.query && (
								<button
									type="button"
									onClick={() => update({ query: "" })}
									className={`text-fg-muted hover:text-page-fg absolute top-1/2 right-2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full ${focusRing}`}
								>
									<X className="h-4 w-4" aria-hidden />
									<span className="sr-only">Clear search</span>
								</button>
							)}
						</div>
					</div>

					<div className="flex items-end gap-3">
						<div className="min-w-0 flex-1 lg:w-44 lg:flex-none">
							<label
								htmlFor="archive-year"
								className={`mb-1.5 block text-xs font-semibold tracking-[0.14em] uppercase ${textSubtle}`}
							>
								Year
							</label>
							<div className="relative">
								<select
									id="archive-year"
									value={filters.year}
									onChange={(e) => update({ year: e.target.value })}
									className="border-border bg-page text-page-fg focus:border-theme-focus focus:ring-theme-focus/25 h-11 w-full cursor-pointer appearance-none rounded-full border pr-9 pl-4 text-sm outline-none focus:ring-2"
								>
									<option value="all">All years</option>
									{ARCHIVE_YEARS.map((year) => (
										<option key={year} value={year}>
											{year}
										</option>
									))}
								</select>
								<ChevronDown
									className="text-fg-muted pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2"
									aria-hidden
								/>
							</div>
						</div>
						<button
							type="button"
							onClick={drawPrompt}
							className={`bg-pill text-pill-fg hover:bg-theme-accent-hover inline-flex h-11 shrink-0 items-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors dark:hover:bg-slate-200 ${focusRing}`}
						>
							<Shuffle className="h-4 w-4" aria-hidden />
							Random<span className="max-sm:sr-only"> prompt</span>
						</button>
					</div>
				</div>

				<div className="mt-5 flex flex-col gap-5">
					<div>
						<p
							id="archive-type-label"
							className={`mb-2 text-xs font-semibold tracking-[0.14em] uppercase ${textSubtle}`}
						>
							Type
						</p>
						<div
							role="group"
							aria-labelledby="archive-type-label"
							className="bg-surface-alt dark:bg-surface-elevated/70 grid grid-cols-2 gap-1 rounded-2xl p-1 sm:inline-flex sm:rounded-full"
						>
							{TYPE_OPTIONS.map((option) => {
								const active = filters.type === option.value;
								return (
									<button
										key={option.value}
										type="button"
										onClick={() => update({ type: option.value })}
										aria-pressed={active}
										className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-colors sm:rounded-full ${focusRing} ${
											active
												? "bg-surface text-page-fg ring-border dark:bg-theme-accent/15 dark:ring-theme-accent-muted/50 shadow-sm ring-1"
												: "text-fg-muted hover:text-page-fg"
										}`}
									>
										{option.value !== "all" && (
											<span
												className={`h-2 w-2 rounded-full ${TYPE_STYLES[option.value as ArchiveType].dot}`}
												aria-hidden
											/>
										)}
										{option.label}
										<span
											className={`text-xs tabular-nums ${countAlignment} ${active ? textMuted : textSubtle}`}
										>
											{counts.types[option.value]}
										</span>
									</button>
								);
							})}
						</div>
					</div>

					<div>
						<p
							id="archive-theme-label"
							className={`mb-2 text-xs font-semibold tracking-[0.14em] uppercase ${textSubtle}`}
						>
							Themes
						</p>
						<ul aria-labelledby="archive-theme-label" className="flex flex-wrap gap-2">
							{ARCHIVE_THEMES.map((theme) => {
								const active = filters.themes.includes(theme);
								const count = counts.themes[theme];
								return (
									<li key={theme}>
										<button
											type="button"
											onClick={() => toggleTheme(theme)}
											aria-pressed={active}
											className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm transition-colors ${focusRing} ${
												active
													? "border-theme-accent bg-theme-accent text-page"
													: count === 0
														? "border-border text-fg-muted hover:border-theme-accent-muted border-dashed bg-transparent"
														: "border-border bg-surface text-page-fg hover:border-theme-accent-muted hover:bg-surface-elevated"
											}`}
										>
											{theme}
											<span
												className={`text-xs tabular-nums ${countAlignment} ${active ? "text-page/75" : textSubtle}`}
											>
												{count}
											</span>
										</button>
									</li>
								);
							})}
						</ul>
					</div>
				</div>
			</section>

			{/* ── Random prompt ───────────────────────────────────────── */}
			{drawn && (
				<section
					aria-labelledby="drawn-prompt-heading"
					className="border-theme-accent-muted/40 from-surface to-surface-alt dark:from-surface-elevated dark:to-surface relative overflow-hidden rounded-2xl border bg-gradient-to-br p-6 sm:p-8"
				>
					<div className="flex items-start justify-between gap-4">
						<h2
							id="drawn-prompt-heading"
							className={`flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase ${textSubtle}`}
						>
							<Shuffle className="text-theme-accent-muted h-3.5 w-3.5" aria-hidden />
							Random prompt
						</h2>
						<button
							type="button"
							onClick={() => setDrawn(null)}
							className={`text-fg-muted hover:text-page-fg -mt-1 -mr-1 flex h-8 w-8 items-center justify-center rounded-full ${focusRing}`}
						>
							<X className="h-4 w-4" aria-hidden />
							<span className="sr-only">Close random prompt</span>
						</button>
					</div>
					<div ref={drawnRef} tabIndex={-1} aria-live="polite" className="outline-none">
						{drawn.prompt.context && (
							<p className={`mt-4 text-sm leading-relaxed italic ${textMuted}`}>
								{drawn.prompt.context}
							</p>
						)}
						<p
							className={`mt-4 text-xl leading-snug font-medium tracking-tight sm:text-2xl ${textHeading}`}
						>
							{drawn.prompt.text}
						</p>
						{drawn.prompt.followUp && (
							<p className={`mt-3 text-sm leading-relaxed ${textMuted}`}>
								<span className="text-theme-accent-muted mr-1.5 text-[11px] font-semibold tracking-wide uppercase">
									Follow-up
								</span>
								{drawn.prompt.followUp}
							</p>
						)}
						<p className={`mt-4 flex flex-wrap items-center gap-2 text-sm ${textMuted}`}>
							<TypeIcon type={drawn.entry.type} className="h-4 w-4" />
							From{" "}
							<a
								href={`#${drawn.entry.slug}`}
								className={`text-page-fg decoration-theme-line hover:decoration-theme-accent font-medium underline underline-offset-4 ${focusRing}`}
							>
								{drawn.entry.title}
							</a>
						</p>
					</div>
					<div className="mt-6 flex flex-wrap gap-3">
						<button
							type="button"
							onClick={drawPrompt}
							className={`border-border text-page-fg hover:border-theme-accent-muted hover:bg-surface-elevated inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${focusRing}`}
						>
							<RefreshCw className="h-4 w-4" aria-hidden />
							Another one
						</button>
						<button
							type="button"
							onClick={() => handleCopy(drawn.prompt)}
							className={`border-border text-page-fg hover:border-theme-accent-muted hover:bg-surface-elevated inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${focusRing}`}
						>
							<Copy className="h-4 w-4" aria-hidden />
							Copy prompt
						</button>
					</div>
				</section>
			)}

			{/* ── Results ─────────────────────────────────────────────── */}
			<div>
				<div className="mb-6 flex flex-wrap items-center justify-between gap-3">
					<p className={`text-sm ${textMuted}`} aria-live="polite">
						{isFiltered ? (
							<>
								Showing <span className="text-page-fg font-semibold">{resultLabel}</span> of{" "}
								{ARCHIVE_ENTRIES.length}
							</>
						) : (
							<>
								All <span className="text-page-fg font-semibold">{resultLabel}</span>, newest first
							</>
						)}
					</p>
					{isFiltered && (
						<button
							type="button"
							onClick={() => setFilters(DEFAULT_FILTERS)}
							className={`text-page-fg decoration-theme-line hover:decoration-theme-accent inline-flex items-center gap-1.5 rounded-full text-sm font-medium underline underline-offset-4 ${focusRing}`}
						>
							<X className="h-3.5 w-3.5" aria-hidden />
							Clear filters
						</button>
					)}
				</div>

				{results.length === 0 ? (
					<div className={dashedEmpty}>
						<SearchX className="text-theme-accent-muted mx-auto mb-3 h-8 w-8" aria-hidden />
						<p className={`font-medium ${textHeading}`}>No sessions match those filters.</p>
						<p className={`mt-2 text-sm ${textSubtle}`}>
							Try a different word, or widen the type, year or themes.
						</p>
						<button
							type="button"
							onClick={() => setFilters(DEFAULT_FILTERS)}
							className={`border-border text-page-fg hover:border-theme-accent-muted hover:bg-surface-elevated mt-6 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${focusRing}`}
						>
							Clear filters
						</button>
					</div>
				) : (
					<div className="space-y-14">
						{groups.map(([year, entries]) => (
							<YearSection
								key={year}
								year={year}
								entries={entries}
								filters={filters}
								onToggleTheme={toggleTheme}
								onCopy={handleCopy}
							/>
						))}
					</div>
				)}
			</div>

			{/* ── Toast ───────────────────────────────────────────────── */}
			<div
				role="status"
				aria-live="polite"
				className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4"
			>
				{toast && (
					<p
						key={toast.id}
						className="bg-pill text-pill-fg animate-slide-up rounded-full px-4 py-2.5 text-sm font-medium shadow-lg"
					>
						{toast.message}
					</p>
				)}
			</div>
		</div>
	);
}

function YearSection({
	year,
	entries,
	filters,
	onToggleTheme,
	onCopy,
}: {
	year: string;
	entries: ArchiveEntry[];
	filters: ArchiveFilters;
	onToggleTheme: (theme: ArchiveTheme) => void;
	onCopy: (prompt: NormalizedPrompt) => Promise<boolean>;
}) {
	const dated = entries.filter((e) => e.date).map((e) => e.date as string);
	const first = dated.length > 0 ? formatMonthYear(dated[dated.length - 1]) : undefined;
	const last = dated.length > 0 ? formatMonthYear(dated[0]) : undefined;
	const range = first && last ? (first === last ? first : `${first} – ${last}`) : undefined;
	const headingId = discussionArchiveYearId(year);

	return (
		<section
			aria-labelledby={headingId}
			className="lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-10"
		>
			<header className="mb-5 lg:mb-0">
				<div className="lg:sticky lg:top-28">
					<p className={`text-xs font-semibold tracking-[0.14em] uppercase ${textSubtle}`}>
						Academic year
					</p>
					<h2
						id={headingId}
						className={`mt-1 scroll-mt-28 text-3xl font-semibold tracking-tight md:text-4xl ${textHeading}`}
					>
						{year}
					</h2>
					<p className={`mt-2 text-sm ${textMuted}`}>
						<span className="text-page-fg font-medium">
							{entries.length} {entries.length === 1 ? "session" : "sessions"}
						</span>
						{range && (
							<>
								<span className="text-theme-line mx-2 lg:hidden" aria-hidden>
									·
								</span>
								<span className="whitespace-nowrap lg:mt-0.5 lg:block">{range}</span>
							</>
						)}
					</p>
					<div className="bg-theme-line mt-4 hidden h-px w-16 lg:block" aria-hidden />
				</div>
			</header>
			<div className="space-y-5">
				{entries.map((entry) => (
					<ArchiveCard
						key={entry.slug}
						entry={entry}
						query={filters.query}
						activeThemes={filters.themes}
						onToggleTheme={onToggleTheme}
						onCopy={onCopy}
					/>
				))}
			</div>
		</section>
	);
}
