import type { Metadata } from "next";
import type { LucideIcon } from "lucide-react";
import {
	BookOpen,
	CalendarCheck,
	GraduationCap,
	HeartHandshake,
	Hospital,
	Info,
	LifeBuoy,
	MapPinned,
	MessageSquareText,
	UserRound,
	Users,
} from "lucide-react";
import { EMAIL } from "@/app/constants";
import DarkPageShell from "@/components/layout/DarkPageShell";
import PageHeader from "@/components/layout/PageHeader";
import ContactLinks from "@/components/resources/ContactLinks";
import CrisisBox from "@/components/resources/CrisisBox";
import ResourceCard from "@/components/resources/ResourceCard";
import ResourceLink from "@/components/resources/ResourceLink";
import { surfaceCard, textHeading, textMuted } from "@/lib/theme";
import { LAST_VERIFIED, resourcesIn, type ResourceCategory } from "./resourcesData";

export const metadata: Metadata = {
	title: "Mental Health Resources | UBC Men's Mental Health Club",
	description:
		"Verified crisis lines, UBC services, BC supports, men's mental health and peer support resources for UBC students, all in one place.",
};

const lastVerifiedLabel = new Date(`${LAST_VERIFIED}T00:00:00Z`).toLocaleDateString("en-CA", {
	timeZone: "UTC",
	year: "numeric",
	month: "long",
	day: "numeric",
});

interface Section {
	id: string;
	label: string;
	title: string;
	description: string;
	icon: LucideIcon;
	groups: { title?: string; icon?: LucideIcon; category: ResourceCategory }[];
}

const SECTIONS: Section[] = [
	{
		id: "crisis",
		label: "Crisis",
		title: "Crisis lines and urgent care",
		description:
			"Lines you can call or text any time, and where to go for urgent care near campus.",
		icon: LifeBuoy,
		groups: [
			{ title: "24/7 crisis and support lines", category: "crisis" },
			{ title: "Urgent and emergency care", icon: Hospital, category: "urgent-care" },
		],
	},
	{
		id: "ubc",
		label: "UBC",
		title: "UBC services",
		description: "Support on the UBC Vancouver campus, from counselling to accommodations.",
		icon: GraduationCap,
		groups: [{ category: "ubc" }],
	},
	{
		id: "off-campus",
		label: "Off-campus",
		title: "BC and Canada",
		description: "Free provincial services you can reach by phone, app, online or in person.",
		icon: MapPinned,
		groups: [{ category: "off-campus" }],
	},
	{
		id: "mens-health",
		label: "Men's health",
		title: "Men's mental health",
		description: "Resources built with men in mind.",
		icon: UserRound,
		groups: [{ category: "mens-health" }],
	},
	{
		id: "peer-support",
		label: "Peer support",
		title: "Peer support",
		description:
			"Talk with other students who get it. Peer support isn't counselling, but it can be an easier first step.",
		icon: Users,
		groups: [{ category: "peer-support" }],
	},
	{
		id: "reading",
		label: "Reading",
		title: "Reading and self-help",
		description: "Self-paced reading, courses and self-checks, including posts from our blog.",
		icon: BookOpen,
		groups: [{ category: "reading" }],
	},
];

const chipClass =
	"inline-flex min-h-10 items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium text-page-fg transition-colors hover:border-theme-accent-muted hover:bg-surface-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-theme-focus";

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
			link: { href: "#peer-support", label: "Peer support options" },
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
						title="Mental health resources"
						description="A starting point for finding support at UBC and across BC. We're a peer-support club, not a crisis service, so if you need help now, use the lines below."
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

					<nav
						aria-label="Resource categories"
						className="bg-page/95 border-border z-30 -mx-6 mt-12 border-y px-6 py-3 backdrop-blur-sm md:sticky md:top-[72px]"
					>
						<ul className="flex flex-wrap gap-2">
							{SECTIONS.map((s) => (
								<li key={s.id}>
									<a href={`#${s.id}`} className={chipClass}>
										<s.icon className="text-theme-accent h-4 w-4 shrink-0" aria-hidden />
										{s.label}
									</a>
								</li>
							))}
						</ul>
					</nav>

					{SECTIONS.map((section) => (
						<section
							key={section.id}
							id={section.id}
							aria-labelledby={`${section.id}-heading`}
							className="mt-16 scroll-mt-28 md:scroll-mt-44"
						>
							<div className="flex items-start gap-3">
								<span className="bg-surface-elevated border-border mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border">
									<section.icon className="text-theme-accent h-5 w-5" aria-hidden />
								</span>
								<div className="min-w-0">
									<h2
										id={`${section.id}-heading`}
										className={`text-2xl font-semibold tracking-tight md:text-3xl ${textHeading}`}
									>
										{section.title}
									</h2>
									<p className={`mt-1 text-base leading-relaxed ${textMuted}`}>
										{section.description}
									</p>
								</div>
							</div>

							{section.groups.map((group) => (
								<div key={group.category} className="mt-8">
									{group.title && (
										<h3
											className={`mb-4 text-sm font-semibold tracking-wide uppercase ${textMuted}`}
										>
											{group.title}
										</h3>
									)}
									<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
										{resourcesIn(group.category).map((r) => (
											<ResourceCard key={r.id} resource={r} />
										))}
									</div>
								</div>
							))}
						</section>
					))}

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
