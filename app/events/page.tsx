import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { getFutureCalendarEvents } from "@/lib/calendarEvent";
import EventList from "@/components/events/EventList";
import EventMonthCalendar from "@/components/events/EventMonthCalendar";
import EventTabs from "@/components/events/EventTabs";
import EventsViewToggle, { parseEventsView } from "@/components/events/EventsViewToggle";
import { EventsSkeleton, MonthCalendarSkeleton } from "@/components/events/skeletons";
import DarkPageShell from "@/components/layout/DarkPageShell";
import PageHeader from "@/components/layout/PageHeader";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
	title: "Upcoming Events",
	description:
		"Join discussions, runs, study sessions, and more with the UBC Men's Mental Health Club community.",
	alternates: { canonical: "/events" },
};

export default async function EventsPage({
	searchParams,
}: {
	searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
	const { view: viewParam, month } = await searchParams;
	const view = parseEventsView(viewParam);

	// With nothing coming up, land on past events instead of an empty list.
	if (viewParam === undefined) {
		let hasUpcoming = true;
		try {
			hasUpcoming = (await getFutureCalendarEvents()).length > 0;
		} catch {
			// Calendar unavailable: keep the upcoming page and its error state.
		}
		if (!hasUpcoming) redirect("/events/past");
	}

	return (
		<DarkPageShell>
			<main className="px-6 pt-28 pb-24">
				<div className="mx-auto max-w-7xl">
					<PageHeader
						title="Upcoming Events"
						description="Join discussions, runs, study sessions, and more with the UBC MMHC community."
					/>

					<EventTabs active="upcoming" />

					<EventsViewToggle active={view} />

					{view === "month" ? (
						<Suspense fallback={<MonthCalendarSkeleton />}>
							<EventMonthCalendar month={typeof month === "string" ? month : undefined} />
						</Suspense>
					) : (
						<Suspense fallback={<EventsSkeleton />}>
							<EventList />
						</Suspense>
					)}
				</div>
			</main>
		</DarkPageShell>
	);
}
