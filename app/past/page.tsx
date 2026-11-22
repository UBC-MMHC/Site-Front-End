import DarkPageShell from "@/components/layout/DarkPageShell";
import PageHeader from "@/components/layout/PageHeader";
import PastEventsGallery from "@/components/events/PastEventGallery";
import EventTabs from "@/components/events/EventTabs";

import { getPastCalendarEvents } from "@/lib/calendarEvent";
import { buildCalendarEventViews } from "@/lib/calendarEventView";

export const dynamic = "force-dynamic";

export default async function PastEventsPage() {
	let calendarEvents: ReturnType<typeof buildCalendarEventViews> = [];

	try {
		const events = await getPastCalendarEvents();

		calendarEvents = buildCalendarEventViews(events, {
			groupRecurring: false,
		});
	} catch (error) {
		console.error("Failed to load past calendar events:", error);
	}

	return (
		<DarkPageShell>
			<main className="px-6 pt-28 pb-24">
				<div className="mx-auto max-w-7xl">
					<PageHeader
						title="Past Events"
						description="Take a look back at the events and memories we've shared as a community."
					/>

					<EventTabs />

					<PastEventsGallery calendarEvents={calendarEvents} />
				</div>
			</main>
		</DarkPageShell>
	);
}
