"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Images, MapPin, PlayCircle, Repeat } from "lucide-react";

import {
	EVENT_CATEGORIES,
	formatEventDates,
	type EventCategory,
	type PastEvent,
} from "@/lib/pastEvents";
import type { CalendarArchiveItem } from "@/lib/calendarArchive";
import { dashedEmpty, surfaceCard, textHeading, textMuted, textSubtle } from "@/lib/theme";

const ALL_CATEGORIES = "All";
const ALL_YEARS = "All years";

type CategoryFilter = EventCategory | typeof ALL_CATEGORIES;

const focusRing =
	"focus-visible:ring-theme-focus focus-visible:ring-offset-page focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none";

function yearOf(date: string): string {
	return date.slice(0, 4);
}

function updateUrl(category: CategoryFilter, year: string) {
	const params = new URLSearchParams();
	if (category !== ALL_CATEGORIES) params.set("category", category);
	if (year !== ALL_YEARS) params.set("year", year);
	const query = params.toString();
	window.history.replaceState(null, "", query ? `?${query}` : window.location.pathname);
}

function PastEventCard({ event, eager }: { event: PastEvent; eager: boolean }) {
	const cover = event.photos[0];
	const extraPhotos = event.photos.length - 1;

	return (
		<li className="list-none">
			<Link
				href={`/events/past/${event.id}`}
				className={`group block h-full overflow-hidden ${surfaceCard} hover:border-theme-accent-muted/50 transition-all hover:-translate-y-0.5 hover:shadow-md ${focusRing}`}
			>
				<div className="bg-surface-elevated relative aspect-square w-full overflow-hidden">
					{cover ? (
						<Image
							src={cover.src}
							alt={cover.alt}
							fill
							sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
							className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
							loading={eager ? "eager" : "lazy"}
						/>
					) : (
						<div className="flex h-full items-center justify-center">
							<Images className="text-theme-accent-muted h-10 w-10" aria-hidden="true" />
						</div>
					)}
					<div className="absolute right-3 bottom-3 flex gap-2">
						{event.reel && (
							<span className="inline-flex items-center gap-1 rounded-full bg-black/65 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
								<PlayCircle className="h-3.5 w-3.5" aria-hidden="true" />
								Video
							</span>
						)}
						{extraPhotos > 0 && (
							<span className="inline-flex items-center gap-1 rounded-full bg-black/65 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
								<Images className="h-3.5 w-3.5" aria-hidden="true" />
								{event.photos.length}
								<span className="sr-only"> photos</span>
							</span>
						)}
					</div>
				</div>

				<div className="space-y-2 p-5">
					<p className={`text-xs font-semibold tracking-wide uppercase ${textSubtle}`}>
						{event.category}
					</p>
					<h3 className={`text-lg leading-snug font-semibold ${textHeading} group-hover:underline`}>
						{event.title}
					</h3>
					<p className={`flex items-center gap-2 text-sm ${textMuted}`}>
						<CalendarDays className="h-4 w-4 shrink-0" aria-hidden="true" />
						<time dateTime={event.date}>{formatEventDates(event)}</time>
					</p>
					{event.sessions && event.sessions.length > 0 && (
						<p className={`flex items-center gap-2 text-sm ${textMuted}`}>
							<Repeat className="h-4 w-4 shrink-0" aria-hidden="true" />
							{event.sessions.length} sessions
						</p>
					)}
					{event.location && (
						<p className={`flex items-start gap-2 text-sm ${textMuted}`}>
							<MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
							<span className="line-clamp-1">{event.location}</span>
						</p>
					)}
					{event.partners && event.partners.length > 0 && (
						<p className={`line-clamp-1 text-sm ${textSubtle}`}>With {event.partners.join(", ")}</p>
					)}
				</div>
			</Link>
		</li>
	);
}

function CalendarArchiveList({ items }: { items: CalendarArchiveItem[] }) {
	if (items.length === 0) return null;

	return (
		<details className={`group ${surfaceCard} p-5 md:p-6`}>
			<summary
				className={`flex cursor-pointer list-none items-center justify-between gap-4 rounded-lg ${focusRing}`}
			>
				<span>
					<span className={`block font-semibold ${textHeading}`}>
						More from the club calendar ({items.length})
					</span>
					<span className={`mt-1 block text-sm ${textMuted}`}>
						Past events from our Google Calendar that don&apos;t have photos here yet.
					</span>
				</span>
				<span
					aria-hidden="true"
					className={`text-xl transition-transform group-open:rotate-45 ${textMuted}`}
				>
					+
				</span>
			</summary>
			<ul className="divide-border mt-5 divide-y">
				{items.map((item) => (
					<li
						key={item.id}
						className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:gap-4"
					>
						<span className={`w-40 shrink-0 text-sm ${textSubtle}`}>{item.dateLabel}</span>
						<span className="min-w-0">
							<span className={`font-medium ${textHeading}`}>{item.title}</span>
							{item.sessions > 1 && (
								<span className={`ml-2 inline-flex items-center gap-1 text-xs ${textSubtle}`}>
									<Repeat className="h-3 w-3" aria-hidden="true" />
									{item.sessions} sessions
								</span>
							)}
							{item.location && (
								<span className={`block text-sm ${textMuted}`}>{item.location}</span>
							)}
						</span>
					</li>
				))}
			</ul>
		</details>
	);
}

export default function PastEventsGallery({
	events,
	calendarItems = [],
	initialCategory,
	initialYear,
}: {
	events: PastEvent[];
	calendarItems?: CalendarArchiveItem[];
	initialCategory?: string;
	initialYear?: string;
}) {
	const years = useMemo(
		() =>
			[...new Set(events.map((event) => yearOf(event.date)))].sort((a, b) => b.localeCompare(a)),
		[events]
	);

	const [category, setCategory] = useState<CategoryFilter>(
		EVENT_CATEGORIES.find((item) => item === initialCategory) ?? ALL_CATEGORIES
	);
	const [year, setYear] = useState<string>(
		initialYear && years.includes(initialYear) ? initialYear : ALL_YEARS
	);

	const categories = useMemo(
		() => EVENT_CATEGORIES.filter((item) => events.some((event) => event.category === item)),
		[events]
	);

	// On phones the chips scroll sideways: bring a category picked from the URL into view.
	const chipsRef = useRef<HTMLDivElement>(null);
	useEffect(() => {
		const group = chipsRef.current;
		const active = group?.querySelector<HTMLElement>('[aria-pressed="true"]');
		if (group && active && group.scrollWidth > group.clientWidth) {
			group.scrollLeft = active.offsetLeft - group.offsetLeft - 24;
		}
	}, []);

	const filtered = useMemo(
		() =>
			events.filter(
				(event) =>
					(category === ALL_CATEGORIES || event.category === category) &&
					(year === ALL_YEARS || yearOf(event.date) === year)
			),
		[events, category, year]
	);

	const filteredCalendar = useMemo(
		() =>
			calendarItems.filter(
				(item) =>
					(category === ALL_CATEGORIES || item.category === category) &&
					(year === ALL_YEARS || item.years.includes(year))
			),
		[calendarItems, category, year]
	);

	const groups = useMemo(() => {
		const byYear = new Map<string, PastEvent[]>();
		for (const event of filtered) {
			const key = yearOf(event.date);
			byYear.set(key, [...(byYear.get(key) ?? []), event]);
		}
		return [...byYear.entries()];
	}, [filtered]);

	// Chip counts follow the year filter so they always match what clicking shows.
	const countFor = (item: CategoryFilter) =>
		events.filter(
			(event) =>
				(item === ALL_CATEGORIES || event.category === item) &&
				(year === ALL_YEARS || yearOf(event.date) === year)
		).length;

	function selectCategory(next: CategoryFilter) {
		setCategory(next);
		updateUrl(next, year);
	}

	function selectYear(next: string) {
		setYear(next);
		updateUrl(category, next);
	}

	const chip = (active: boolean) =>
		`shrink-0 rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors ${focusRing} ${
			active
				? "bg-pill text-pill-fg"
				: "border-border text-page-fg hover:bg-surface-elevated border"
		}`;

	return (
		<div className="space-y-10">
			<div className="space-y-4">
				<div
					ref={chipsRef}
					role="group"
					aria-label="Filter by category"
					className="-mx-6 flex gap-2 overflow-x-auto px-6 py-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 [&::-webkit-scrollbar]:hidden"
				>
					{[ALL_CATEGORIES, ...categories].map((item) => (
						<button
							key={item}
							type="button"
							onClick={() => selectCategory(item as CategoryFilter)}
							aria-pressed={category === item}
							className={chip(category === item)}
						>
							{item} <span className="opacity-60">({countFor(item as CategoryFilter)})</span>
						</button>
					))}
				</div>

				<div className="flex flex-wrap items-center justify-end gap-4">
					<label className={`flex items-center gap-3 text-sm ${textMuted}`}>
						Year
						<select
							value={year}
							onChange={(event) => selectYear(event.target.value)}
							className={`border-border bg-surface text-page-fg rounded-lg border px-3 py-2 text-sm ${focusRing}`}
						>
							<option value={ALL_YEARS}>{ALL_YEARS}</option>
							{years.map((item) => (
								<option key={item} value={item}>
									{item}
								</option>
							))}
						</select>
					</label>
				</div>
			</div>

			{groups.length > 0 ? (
				groups.map(([groupYear, groupEvents], groupIndex) => (
					<section
						key={groupYear}
						aria-labelledby={`past-events-${groupYear}`}
						className="space-y-5"
					>
						<h2
							id={`past-events-${groupYear}`}
							className={`flex items-baseline gap-3 text-2xl font-semibold md:text-3xl ${textHeading}`}
						>
							{groupYear}
							<span className={`text-sm font-normal ${textSubtle}`}>
								{groupEvents.length} event{groupEvents.length === 1 ? "" : "s"}
							</span>
						</h2>
						<ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
							{groupEvents.map((event, index) => (
								<PastEventCard key={event.id} event={event} eager={groupIndex === 0 && index < 3} />
							))}
						</ul>
					</section>
				))
			) : (
				<div className={dashedEmpty}>
					<p className={`font-medium ${textHeading}`}>No events match those filters.</p>
					<button
						type="button"
						onClick={() => {
							setCategory(ALL_CATEGORIES);
							setYear(ALL_YEARS);
							updateUrl(ALL_CATEGORIES, ALL_YEARS);
						}}
						className={`text-theme-accent mt-3 text-sm font-medium underline-offset-4 hover:underline ${focusRing}`}
					>
						Show all events
					</button>
				</div>
			)}

			<CalendarArchiveList items={filteredCalendar} />
		</div>
	);
}
