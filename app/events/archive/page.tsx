import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, HeartHandshake } from "lucide-react";
import DarkPageShell from "@/components/layout/DarkPageShell";
import PageHeader from "@/components/layout/PageHeader";
import ArchiveBrowser, { ArchiveBrowserFromUrl } from "@/components/archive/ArchiveBrowser";
import { focusRing } from "@/components/archive/ArchiveUi";
import { TOTAL_PROMPTS } from "@/components/archive/archiveUtils";
import { pillOutline, surfaceCard, textHeading, textMuted } from "@/lib/theme";
import { ARCHIVE_ENTRIES } from "./archiveData";

export const metadata: Metadata = {
	title: "Discussions & Journaling Archive | UBC Men's Mental Health Club",
	description:
		"Every topic and prompt from UBC MMHC's weekly discussions, journaling workshops and book talks, searchable and filterable by theme and year.",
};

const count = (type: string) => ARCHIVE_ENTRIES.filter((e) => e.type === type).length;

const STATS = [
	{ value: count("discussion"), label: "discussions" },
	{ value: count("journaling"), label: "journaling sessions" },
	{ value: count("book-talk"), label: "book talks" },
	{ value: TOTAL_PROMPTS, label: "prompts" },
];

const GROUND_RULES = [
	{
		title: "Not a debate",
		body: "There’s no single right answer in self-improvement. We pool perspectives, because what works for one person may not work for another.",
	},
	{
		title: "Action over rumination",
		body: "Naming a struggle takes courage. Then we look for a next step, because finding what we can control is what gives us agency.",
	},
	{
		title: "Listening counts",
		body: "Listening matters as much as sharing. What’s said in the group stays there, and anyone can pass on a question.",
	},
];

export default function DiscussionArchivePage() {
	return (
		<DarkPageShell>
			<main className="px-6 pt-28 pb-24">
				<div className="mx-auto max-w-7xl">
					<nav
						aria-label="Events"
						className="mb-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm"
					>
						<Link
							href="/events"
							className={`text-fg-muted hover:text-page-fg inline-flex items-center gap-1.5 rounded-sm font-medium transition-colors ${focusRing}`}
						>
							<ArrowLeft className="h-4 w-4" aria-hidden />
							All events
						</Link>
						<span className="bg-border h-4 w-px" aria-hidden />
						<Link
							href="/events/past"
							className={`text-fg-muted hover:text-page-fg rounded-sm font-medium transition-colors ${focusRing}`}
						>
							Past events
						</Link>
					</nav>

					<div className="mb-12 grid gap-10 md:mb-16 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start lg:gap-16">
						<div>
							<PageHeader
								eyebrow="Archive"
								title="Discussions & Journaling Archive"
								description="Every topic and prompt from our weekly discussions, journaling workshops and book talks. Revisit a session, bring a question to a friend, or sit down and journal on your own."
							/>
							<dl className="-mt-4 grid grid-cols-2 gap-x-6 gap-y-5 sm:flex sm:flex-wrap sm:gap-x-10 md:-mt-6">
								{STATS.map((stat) => (
									<div key={stat.label} className="flex flex-col-reverse">
										<dt className={`text-sm ${textMuted}`}>{stat.label}</dt>
										<dd
											className={`text-3xl font-semibold tracking-tight tabular-nums md:text-4xl ${textHeading}`}
										>
											{stat.value}
										</dd>
									</div>
								))}
							</dl>
						</div>

						<aside aria-labelledby="ground-rules-heading" className={`p-6 lg:mt-12 ${surfaceCard}`}>
							<h2
								id="ground-rules-heading"
								className={`text-xs font-semibold tracking-[0.14em] uppercase ${textMuted}`}
							>
								How our discussions work
							</h2>
							<ol className="mt-4 space-y-4">
								{GROUND_RULES.map((rule, i) => (
									<li key={rule.title} className="flex gap-3">
										<span
											className="text-theme-accent-muted pt-0.5 text-xs font-semibold tabular-nums"
											aria-hidden
										>
											0{i + 1}
										</span>
										<div>
											<p className={`text-sm font-semibold ${textHeading}`}>{rule.title}</p>
											<p className={`mt-1 text-sm leading-relaxed ${textMuted}`}>{rule.body}</p>
										</div>
									</li>
								))}
							</ol>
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
