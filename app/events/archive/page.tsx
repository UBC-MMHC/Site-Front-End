import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, HeartHandshake } from "lucide-react";
import EventTabs from "@/components/events/EventTabs";
import { hasUpcomingEvents } from "@/lib/calendarEvent";
import DarkPageShell from "@/components/layout/DarkPageShell";
import PageHeader from "@/components/layout/PageHeader";
import ArchiveBrowser, { ArchiveBrowserFromUrl } from "@/components/archive/ArchiveBrowser";
import { focusRing } from "@/components/archive/ArchiveUi";
import { pillOutline, surfaceCard, textHeading, textMuted } from "@/lib/theme";

// Re-check the calendar hourly so the Upcoming tab reflects new events.
export const revalidate = 3600;

export const metadata: Metadata = {
	title: "Discussions & Journaling Archive",
	description:
		"Every topic and prompt from UBC MMHC's weekly discussions, journaling workshops and book talks, searchable and filterable by theme and year.",
};

const GROUND_RULES = [
	{
		title: "Not a debate",
		body: "No single right answer. What works for one person may not for another.",
	},
	{
		title: "Action over rumination",
		body: "Name the struggle, then find a next step you can control.",
	},
	{
		title: "Listening counts",
		body: "Listening matters as much as sharing. What’s said here stays here, and anyone can pass.",
	},
];

export default async function DiscussionArchivePage() {
	return (
		<DarkPageShell>
			<main className="px-6 pt-28 pb-24">
				<div className="mx-auto max-w-7xl">
					<EventTabs active="archive" noUpcoming={!(await hasUpcomingEvents())} />

					<div className="mb-12 grid gap-10 md:mb-16 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start lg:gap-16">
						<div>
							<PageHeader
								title="Discussions & Journaling Archive"
								description="Every topic and prompt from our discussions, journaling workshops and book talks."
							/>
						</div>

						<aside
							aria-labelledby="ground-rules-heading"
							className={`p-6 lg:-translate-x-4 ${surfaceCard}`}
						>
							<h2
								id="ground-rules-heading"
								className={`text-xs font-semibold tracking-[0.14em] uppercase ${textMuted}`}
							>
								How our discussions work
							</h2>
							<ul className="mt-4 space-y-4">
								{GROUND_RULES.map((rule) => (
									<li key={rule.title}>
										<div>
											<p className={`text-sm font-semibold ${textHeading}`}>{rule.title}</p>
											<p className={`mt-1 text-sm leading-relaxed ${textMuted}`}>{rule.body}</p>
										</div>
									</li>
								))}
							</ul>
						</aside>
					</div>

					<Suspense fallback={<ArchiveBrowser />}>
						<ArchiveBrowserFromUrl />
					</Suspense>

					<div className="mt-20 grid gap-5 md:grid-cols-2">
						<section aria-labelledby="support-heading" className={`p-6 sm:p-8 ${surfaceCard}`}>
							<h2
								id="support-heading"
								className={`flex items-center gap-2 text-lg font-semibold ${textHeading}`}
							>
								<HeartHandshake className="text-theme-accent-muted h-5 w-5" aria-hidden />A note on
								these prompts
							</h2>
							<p className={`mt-3 text-sm leading-relaxed ${textMuted}`}>
								They’re written for small-group conversation and personal reflection, not as a
								substitute for professional support. If you’re going through a hard time,{" "}
								<a
									href="https://students.ubc.ca/health/mental-health-care-ubc/"
									target="_blank"
									rel="noopener noreferrer"
									className={`text-page-fg decoration-theme-line hover:decoration-theme-accent font-medium underline underline-offset-4 ${focusRing}`}
								>
									UBC Student Health and Wellbeing
									<span className="sr-only"> (opens in a new tab)</span>
								</a>{" "}
								and{" "}
								<a
									href="https://here2talk.ca/"
									target="_blank"
									rel="noopener noreferrer"
									className={`text-page-fg decoration-theme-line hover:decoration-theme-accent font-medium underline underline-offset-4 ${focusRing}`}
								>
									Here2Talk
									<span className="sr-only"> (opens in a new tab)</span>
								</a>{" "}
								(free and 24/7 for BC post-secondary students) are there to help. In an emergency,
								call 9-1-1.
							</p>
						</section>

						<section
							aria-labelledby="join-heading"
							className={`flex flex-col justify-between gap-6 p-6 sm:p-8 ${surfaceCard}`}
						>
							<div>
								<h2 id="join-heading" className={`text-lg font-semibold ${textHeading}`}>
									Talk it through in person
								</h2>
								<p className={`mt-3 text-sm leading-relaxed ${textMuted}`}>
									These questions land differently in a room of people being honest with each other.
									Come to a discussion and bring a friend.
								</p>
							</div>
							<Link
								href="/events"
								className={`inline-flex w-fit items-center gap-2 ${pillOutline} ${focusRing}`}
							>
								See upcoming events
								<ArrowRight className="h-4 w-4" aria-hidden />
							</Link>
						</section>
					</div>
				</div>
			</main>
		</DarkPageShell>
	);
}
