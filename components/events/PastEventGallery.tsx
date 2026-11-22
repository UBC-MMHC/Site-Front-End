"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Images, Instagram } from "lucide-react";

import { EVENT_CATEGORIES, pastEvents, type PastEvent } from "@/lib/pastEvents";

import type { CalendarEventView } from "@/lib/calendarEventView";

import { categorizeCalendarEvent, cleanCalendarDescription } from "@/lib/calendarCategory";

import { surfaceCard, surfaceCardHover, textHeading, textMuted, textSubtle } from "@/lib/theme";

type GalleryEvent = Omit<PastEvent, "category"> & {
	category: PastEvent["category"] | "Calendar Events";
	source: "manual" | "calendar";
};

function calendarDate(unix: number): string {
	const parts = new Intl.DateTimeFormat("en-CA", {
		timeZone: "America/Vancouver",
		year: "numeric",
		month: "2-digit",
		day: "2-digit",
	}).formatToParts(new Date(unix));

	const get = (type: string) => parts.find((part) => part.type === type)?.value ?? "";

	return `${get("year")}-${get("month")}-${get("day")}`;
}

function normalizeTitle(title: string): string {
	return title.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function PastEventCard({ event }: { event: GalleryEvent }) {
	const formattedDate = event.date
		? new Date(`${event.date}T12:00:00`).toLocaleDateString("en-CA", {
				month: "long",
				day: "numeric",
				year: "numeric",
				timeZone: "America/Vancouver",
			})
		: "Date to be confirmed";

	return (
		<article className={`relative overflow-hidden ${surfaceCard} ${surfaceCardHover}`}>
			<Link
				href={`/past/${encodeURIComponent(event.id)}`}
				aria-label={`View details for ${event.title}`}
				className="absolute inset-0 z-10"
			>
				<span className="sr-only">View event details</span>
			</Link>

			<div className="bg-surface-elevated relative aspect-[4/3] w-full overflow-hidden">
				{event.imageUrl ? (
					<Image
						src={event.imageUrl}
						alt={`${event.title} event image`}
						fill
						sizes="(max-width: 768px) 100vw, 50vw"
						className="object-contain"
					/>
				) : (
					<div className="flex h-full items-center justify-center">
						<Images className="text-theme-accent-muted h-12 w-12" aria-hidden="true" />
					</div>
				)}
			</div>

			<div className="space-y-4 p-6">
				<p className={`text-xs font-medium ${textSubtle}`}>{event.category}</p>

				<h2 className={`text-xl font-semibold ${textHeading}`}>{event.title}</h2>

				<p className={`flex items-center gap-2 text-sm ${textMuted}`}>
					<CalendarDays size={16} aria-hidden="true" />
					{formattedDate}
				</p>

				<p className={`text-sm leading-relaxed ${textMuted}`}>{event.description}</p>

				{event.instagramUrl && (
					<a
						href={event.instagramUrl}
						target="_blank"
						rel="noopener noreferrer"
						className="text-theme-accent relative z-20 inline-flex items-center gap-2 text-sm font-medium hover:underline"
					>
						<Instagram size={16} aria-hidden="true" />
						View Instagram Post
					</a>
				)}
			</div>
		</article>
	);
}

export default function PastEventsGallery({
	calendarEvents = [],
}: {
	calendarEvents?: CalendarEventView[];
}) {
	const [category, setCategory] = useState("All Events");
	const [year, setYear] = useState("All Years");

	const allEvents = useMemo(() => {
		const manualEvents: GalleryEvent[] = pastEvents.map((event) => ({
			...event,
			source: "manual" as const,
		}));

		const importedEvents: GalleryEvent[] = calendarEvents
			.filter((event) => event.endUnix < Date.now())
			.filter((event) => !["test", "testing"].includes(event.title.trim().toLowerCase()))
			.map((event) => ({
				id: `calendar-${event.id}`,
				title: event.title,
				date: calendarDate(event.startUnix),
				category: categorizeCalendarEvent(event.title, event.description),
				description: cleanCalendarDescription(event.description),
				imageUrl: event.imageUrl,
				source: "calendar" as const,
			}));

		const uniqueImported = importedEvents.filter((event) => {
			return !manualEvents.some((manual) => {
				const manualTitle = normalizeTitle(manual.title);

				const calendarTitle = normalizeTitle(event.title);

				const sameTitle =
					manualTitle === calendarTitle ||
					(manualTitle.length >= 8 &&
						calendarTitle.length >= 8 &&
						(manualTitle.includes(calendarTitle) || calendarTitle.includes(manualTitle)));

				const sameDate = !manual.date || manual.date === event.date;

				return sameTitle && sameDate;
			});
		});

		return [...manualEvents, ...uniqueImported].sort((a, b) =>
			(b.date ?? "").localeCompare(a.date ?? "")
		);
	}, [calendarEvents]);

	const years = useMemo(
		() =>
			[
				...new Set(allEvents.filter((event) => event.date).map((event) => event.date!.slice(0, 4))),
			].sort((a, b) => b.localeCompare(a)),
		[allEvents]
	);

	const categories = ["All Events", ...EVENT_CATEGORIES, "Calendar Events"];

	const filteredEvents = useMemo(
		() =>
			allEvents.filter(
				(event) =>
					(category === "All Events" || event.category === category) &&
					(year === "All Years" || event.date?.startsWith(year))
			),
		[allEvents, category, year]
	);

	return (
		<div className="space-y-8">
			<div className="flex flex-wrap gap-3">
				{categories.map((item) => (
					<button
						key={item}
						type="button"
						onClick={() => setCategory(item)}
						aria-pressed={category === item}
						className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
							category === item
								? "bg-pill text-pill-fg"
								: "border-border text-page-fg hover:bg-surface-elevated border"
						}`}
					>
						{item}
					</button>
				))}
			</div>

			<div className="flex flex-wrap items-center justify-between gap-4">
				<p className={`text-sm ${textMuted}`}>
					{filteredEvents.length} event
					{filteredEvents.length === 1 ? "" : "s"}
				</p>

				<select
					value={year}
					onChange={(event) => setYear(event.target.value)}
					aria-label="Filter events by year"
					className="border-border bg-surface text-page-fg rounded-lg border px-4 py-2 text-sm"
				>
					<option value="All Years">All Years</option>

					{years.map((item) => (
						<option key={item} value={item}>
							{item}
						</option>
					))}
				</select>
			</div>

			{filteredEvents.length > 0 ? (
				<div className="grid grid-cols-1 gap-6 md:grid-cols-2">
					{filteredEvents.map((event) => (
						<PastEventCard key={event.id} event={event} />
					))}
				</div>
			) : (
				<div className="border-border rounded-2xl border border-dashed px-8 py-16 text-center">
					<p className={`font-medium ${textHeading}`}>No events found.</p>

					<p className={`mt-2 text-sm ${textSubtle}`}>Try another category or year.</p>
				</div>
			)}
		</div>
	);
}
