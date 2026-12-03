"use client";

import { useId, useMemo, useState } from "react";
import { Globe, GraduationCap, MapPin, RotateCcw, Search, Wallet, X } from "lucide-react";
import type { FinderResource } from "@/app/resources/resourcesData";
import {
	CATEGORY_LABELS,
	CATEGORY_ORDER,
	EMPTY_FINDER_STATE,
	NO_RESULTS_MESSAGE,
	TAG_LABELS,
	TAG_ORDER,
	filterResources,
	toggleTag,
	type CategoryFilter,
	type FilterTag,
} from "@/lib/resourceFinder";
import { dashedEmpty, textHeading, textMuted } from "@/lib/theme";
import ResourceCard from "./ResourceCard";

const focusRing =
	"focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-theme-focus";

const chip = (active: boolean) =>
	`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors ${focusRing} ${
		active
			? "border-pill bg-pill text-pill-fg"
			: "border-border bg-surface text-page-fg hover:border-theme-accent-muted hover:bg-surface-elevated"
	}`;

const TAG_ICONS = {
	free: Wallet,
	"in-person": MapPin,
	online: Globe,
	ubc: GraduationCap,
} as const;

export default function ResourceFinder({ resources }: { resources: FinderResource[] }) {
	const [query, setQuery] = useState(EMPTY_FINDER_STATE.query);
	const [category, setCategory] = useState<CategoryFilter>(EMPTY_FINDER_STATE.category);
	const [tags, setTags] = useState<FilterTag[]>(EMPTY_FINDER_STATE.tags);

	const searchId = useId();
	const countId = useId();

	const filtered = useMemo(
		() => filterResources(resources, { query, category, tags }),
		[resources, query, category, tags]
	);

	const hasFilters = query.trim() !== "" || category !== "all" || tags.length > 0;

	const activeLabels = [
		category !== "all" ? CATEGORY_LABELS[category] : null,
		...tags.map((tag) => TAG_LABELS[tag]),
	].filter((label): label is string => label !== null);

	function clearAll() {
		setQuery(EMPTY_FINDER_STATE.query);
		setCategory(EMPTY_FINDER_STATE.category);
		setTags(EMPTY_FINDER_STATE.tags);
	}

	return (
		<section
			id="resource-finder"
			aria-labelledby="resource-finder-heading"
			className="mt-16 scroll-mt-28 md:scroll-mt-36"
		>
			<div className="max-w-copy">
				<h2
					id="resource-finder-heading"
					className={`text-2xl font-semibold tracking-tight md:text-3xl ${textHeading}`}
				>
					Find a resource
				</h2>
				<p className={`mt-2 text-base leading-relaxed ${textMuted}`}>
					Search by name, organization, or what you need help with. You can also filter by category
					and how you&apos;d like to connect.
				</p>
			</div>

			<div className="mt-6 space-y-5">
				<div>
					<label htmlFor={searchId} className={`text-sm font-semibold ${textHeading}`}>
						Search
					</label>
					<div className="relative mt-2 max-w-2xl">
						<Search
							className="text-theme-accent pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2"
							aria-hidden
						/>
						<input
							id={searchId}
							type="text"
							value={query}
							onChange={(event) => setQuery(event.target.value)}
							placeholder="Search resources…"
							autoComplete="off"
							aria-describedby={`${searchId}-hint ${countId}`}
							className={`border-border bg-surface text-page-fg placeholder:text-fg-muted hover:border-theme-accent-muted h-14 w-full rounded-full border-2 py-3 pr-14 pl-12 text-base font-medium shadow-sm transition-colors placeholder:font-normal placeholder:opacity-100 md:text-lg ${focusRing}`}
						/>
						{query !== "" && (
							<button
								type="button"
								onClick={() => setQuery("")}
								className={`text-fg-muted hover:text-page-fg absolute top-1/2 right-2.5 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full transition-colors ${focusRing}`}
							>
								<X className="h-4 w-4" aria-hidden />
								<span className="sr-only">Clear search</span>
							</button>
						)}
					</div>
					<p id={`${searchId}-hint`} className={`mt-2 text-sm ${textMuted}`}>
						Try “counselling”, “free”, or “AMS”.
					</p>
				</div>

				<div>
					<p id={`${searchId}-category-label`} className={`text-sm font-semibold ${textHeading}`}>
						Category
					</p>
					<div
						role="group"
						aria-labelledby={`${searchId}-category-label`}
						className="-mx-6 mt-2 flex gap-2 overflow-x-auto px-6 py-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
					>
						<button
							type="button"
							onClick={() => setCategory("all")}
							aria-pressed={category === "all"}
							className={chip(category === "all")}
						>
							All
						</button>
						{CATEGORY_ORDER.map((item) => (
							<button
								key={item}
								type="button"
								onClick={() => setCategory(item)}
								aria-pressed={category === item}
								className={chip(category === item)}
							>
								{CATEGORY_LABELS[item]}
							</button>
						))}
					</div>
				</div>

				<div>
					<p id={`${searchId}-tags-label`} className={`text-sm font-semibold ${textHeading}`}>
						More filters
					</p>
					<div
						role="group"
						aria-labelledby={`${searchId}-tags-label`}
						className="mt-2 flex flex-wrap gap-2"
					>
						{TAG_ORDER.map((tag) => {
							const Icon = TAG_ICONS[tag];
							const active = tags.includes(tag);
							return (
								<button
									key={tag}
									type="button"
									onClick={() => setTags((current) => toggleTag(current, tag))}
									aria-pressed={active}
									className={chip(active)}
								>
									<Icon className="h-4 w-4 shrink-0" aria-hidden />
									{TAG_LABELS[tag]}
								</button>
							);
						})}
						{hasFilters && (
							<button
								type="button"
								onClick={clearAll}
								className={`text-theme-accent hover:text-theme-accent-hover inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full px-3 text-sm font-medium underline-offset-4 transition-colors hover:underline ${focusRing}`}
							>
								<RotateCcw className="h-4 w-4 shrink-0" aria-hidden />
								Clear all
							</button>
						)}
					</div>
				</div>
			</div>

			<div className="mt-8 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
				<p id={countId} aria-live="polite" className={`text-sm font-medium ${textMuted}`}>
					Showing {filtered.length} of {resources.length} resources
					{activeLabels.length > 0 && (
						<span className="font-normal"> · {activeLabels.join(" · ")}</span>
					)}
				</p>
				{hasFilters && (
					<button
						type="button"
						onClick={clearAll}
						className={`text-theme-accent hover:text-theme-accent-hover text-sm font-medium underline underline-offset-4 transition-colors ${focusRing}`}
					>
						Clear filters
					</button>
				)}
			</div>

			{filtered.length > 0 ? (
				<ul className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
					{filtered.map((resource) => (
						<li key={resource.id} className="flex min-w-0">
							<ResourceCard resource={resource} className="w-full" />
						</li>
					))}
				</ul>
			) : (
				<div className={`${dashedEmpty} mt-6`}>
					<Search className="text-fg-muted mx-auto h-8 w-8" aria-hidden />
					<h3 className={`mt-3 text-lg font-semibold ${textHeading}`}>No matches yet</h3>
					<p className={`max-w-copy mx-auto mt-2 text-sm leading-relaxed ${textMuted}`}>
						{NO_RESULTS_MESSAGE}
					</p>
					<button
						type="button"
						onClick={clearAll}
						className={`bg-pill text-pill-fg hover:bg-theme-accent-hover mt-5 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${focusRing}`}
					>
						<RotateCcw className="h-4 w-4" aria-hidden />
						Clear filters
					</button>
				</div>
			)}
		</section>
	);
}
