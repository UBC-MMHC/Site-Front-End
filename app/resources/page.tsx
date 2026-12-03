import type { Metadata } from "next";
import {
	CalendarCheck,
	GraduationCap,
	HeartHandshake,
	Info,
	MessageSquareText,
} from "lucide-react";
import { EMAIL } from "@/app/constants";
import DarkPageShell from "@/components/layout/DarkPageShell";
import PageHeader from "@/components/layout/PageHeader";
import ContactLinks from "@/components/resources/ContactLinks";
import CrisisBox from "@/components/resources/CrisisBox";
import ResourceFinder from "@/components/resources/ResourceFinder";
import ResourceLink from "@/components/resources/ResourceLink";
import { surfaceCard, textHeading, textMuted } from "@/lib/theme";
import { FINDER_RESOURCES, LAST_VERIFIED } from "./resourcesData";

export const metadata: Metadata = {
	title: "Mental Health Resources",
	description:
		"Search verified crisis lines, UBC services, counselling, peer support and online resources for UBC students and BC, all in one place.",
	alternates: { canonical: "/resources" },
};

const lastVerifiedLabel = new Date(`${LAST_VERIFIED}T00:00:00Z`).toLocaleDateString("en-CA", {
	timeZone: "UTC",
	year: "numeric",
	month: "long",
	day: "numeric",
});

function StartHere() {
	const steps = [
		{
			icon: MessageSquareText,
			title: "I need to talk to someone now",
			body: "Here2Talk has counsellors 24/7, free for BC post-secondary students. If you're thinking about suicide, call or text 9-8-8.",
			contacts: [{ kind: "call" as const, label: "1-877-857-3397", value: "18778573397" }],
		},
		{
			icon: GraduationCap,
			title: "I want support at UBC",
			body: "Student Health and Wellbeing is UBC's first stop for any mental health concern. Call to book a counsellor or doctor.",
			contacts: [{ kind: "call" as const, label: "604-822-3811", value: "6048223811" }],
		},
		{
			icon: HeartHandshake,
			title: "I'd rather start with a peer",
			body: "Drop in to AMS Peer Support on weekdays, or come to one of our events and meet other guys.",
			link: { href: "#resource-finder", label: "Browse peer support options" },
		},
	];

	return (
		<section aria-labelledby="start-here-heading" className="mt-12">
			<h2 id="start-here-heading" className={`text-xl font-semibold ${textHeading}`}>
				Not sure where to start?
			</h2>
			<ul className="mt-4 grid gap-4 md:grid-cols-3">
				{steps.map((step) => (
					<li key={step.title} className={`${surfaceCard} flex flex-col p-5`}>
						<step.icon className="text-theme-accent h-5 w-5" aria-hidden />
						<h3 className={`mt-3 font-semibold ${textHeading}`}>{step.title}</h3>
						<p className={`mt-2 text-sm leading-relaxed ${textMuted}`}>{step.body}</p>
						<div className="mt-auto pt-4">
							{step.contacts && <ContactLinks contacts={step.contacts} />}
							{step.link && <ResourceLink href={step.link.href}>{step.link.label}</ResourceLink>}
						</div>
					</li>
				))}
			</ul>
		</section>
	);
}

export default function ResourcesPage() {
	return (
		<DarkPageShell>
			<main className="px-6 pt-28 pb-24">
				<div className="mx-auto max-w-7xl">
					<PageHeader
						eyebrow="Support"
						title="Find the support that fits you"
						description="You don't need to know exactly what you're looking for. Search verified resources for UBC and BC, or start with the free, immediate support below. We're a peer-support club, not a crisis service."
					/>

					<p className={`-mt-8 mb-8 flex items-center gap-2 text-sm md:-mt-10 ${textMuted}`}>
						<CalendarCheck className="h-4 w-4 shrink-0" aria-hidden />
						<span>
							Every number and link was checked against its official source. Last verified{" "}
							<time dateTime={LAST_VERIFIED}>{lastVerifiedLabel}</time>.
						</span>
					</p>

					<CrisisBox />

					<StartHere />

					<ResourceFinder resources={FINDER_RESOURCES} />

					<aside
						aria-labelledby="disclaimer-heading"
						className={`${surfaceCard} mt-20 flex items-start gap-3 p-6`}
					>
						<Info className="text-fg-muted mt-0.5 h-5 w-5 shrink-0" aria-hidden />
						<div className={`text-sm leading-relaxed ${textMuted}`}>
							<h2 id="disclaimer-heading" className={`text-base font-semibold ${textHeading}`}>
								About this page
							</h2>
							<p className="mt-2">
								UBC MMHC is a student-run peer-support club. We are not a clinical, counselling or
								crisis service, and nothing here is medical advice. If you are in danger, call
								9-1-1. If you are thinking about suicide, call or text 9-8-8.
							</p>
							<p className="mt-2">
								We checked every resource against its official website on{" "}
								<time dateTime={LAST_VERIFIED}>{lastVerifiedLabel}</time>. Services change, so
								confirm hours before you go. Spotted something out of date?{" "}
								<a
									href={`mailto:${EMAIL}`}
									className="text-theme-accent hover:text-theme-accent-hover font-medium underline underline-offset-2"
								>
									Email us
								</a>
								.
							</p>
						</div>
					</aside>
				</div>
			</main>
		</DarkPageShell>
	);
}
