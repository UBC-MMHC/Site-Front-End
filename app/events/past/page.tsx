import type { Metadata } from "next";

import EventTabs from "@/components/events/EventTabs";
import { hasUpcomingEvents } from "@/lib/calendarEvent";
import PastEventsGallery from "@/components/events/PastEventGallery";
import DarkPageShell from "@/components/layout/DarkPageShell";
import PageHeader from "@/components/layout/PageHeader";
import { buildCalendarArchive, type CalendarArchiveItem } from "@/lib/calendarArchive";
import { getPastCalendarEvents } from "@/lib/calendarEvent";
import { pastEvents } from "@/lib/pastEventsData";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
	title: "Past Events",
	description:
		"Photos and recaps from UBC Men's Mental Health Club discussions, runs, hikes, collabs and socials.",
	alternates: { canonical: "/events/past" },
};

function firstParam(value: string | string[] | undefined): string | undefined {
	return Array.isArray(value) ? value[0] : value;
}

export default async function PastEventsPage({
	searchParams,
}: {
	searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
	const query = await searchParams;

	let calendarItems: CalendarArchiveItem[] = [];
	try {
		calendarItems = buildCalendarArchive(await getPastCalendarEvents(), pastEvents);
	} catch (error) {
		console.error("Failed to load past calendar events:", error);
	}

	const firstYear = pastEvents.at(-1)?.date.slice(0, 4);

	return (
		<DarkPageShell>
			<main className="px-6 pt-28 pb-24">
				<div className="mx-auto max-w-7xl">
					<PageHeader
						title="Past Events"
						description={`A look back at ${pastEvents.length} events since ${firstYear}: discussions, runs, hikes, collabs and socials, with photos from our Instagram.`}
					/>

					<EventTabs active="past" noUpcoming={!(await hasUpcomingEvents())} />

					<PastEventsGallery
						events={pastEvents}
						calendarItems={calendarItems}
						initialCategory={firstParam(query.category)}
						initialYear={firstParam(query.year)}
					/>
				</div>
			</main>
		</DarkPageShell>
	);
}
