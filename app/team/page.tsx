import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Instagram } from "lucide-react";
import { EMAIL, EXEC_SIGNUP_URL, MEMBERSHIP_SIGNUP_URL } from "@/app/constants";
import DarkPageShell from "@/components/layout/DarkPageShell";
import PageHeader from "@/components/layout/PageHeader";
import TeamMemberCard from "@/components/team/TeamMemberCard";
import { pillOutline, pillPrimary, surfaceCard, textHeading, textMuted } from "@/lib/theme";
import { sortByProfile, TEAM_GROUPS, TEAM_YEAR } from "./teamData";

export const metadata: Metadata = {
	title: "Meet the Team",
	description:
		"Meet the UBC students on the Men's Mental Health Club executive team: the people behind our discussions, events, and community.",
	openGraph: {
		title: "Meet the Team",
		description:
			"Meet the UBC students on the Men's Mental Health Club executive team: the people behind our discussions, events, and community.",
	},
};

const MEET_EXECS_POST = "https://www.instagram.com/p/DUHRafoEr-p/";

function MeetTheExecsPost() {
	return (
		<section
			aria-labelledby="meet-execs-post-heading"
			className={`${surfaceCard} mb-16 grid grid-cols-1 gap-8 p-8 md:mb-20 md:p-12 lg:grid-cols-[1fr_400px] lg:items-center`}
		>
			<div>
				<h2
					id="meet-execs-post-heading"
					className={`text-2xl font-semibold tracking-tight md:text-3xl ${textHeading}`}
				>
					Meet the execs on Instagram
				</h2>
				<p className={`max-w-copy mt-4 text-base leading-relaxed ${textMuted}`}>
					Our &ldquo;Meet the Exec Team&rdquo; post has a slide for each exec: what brought them to
					the club and their favourite way to look after their mental health.
				</p>
				<a
					href={MEET_EXECS_POST}
					target="_blank"
					rel="noopener noreferrer"
					className={`${pillOutline} focus-visible:outline-theme-focus mt-6 inline-flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2`}
				>
					<Instagram className="h-4 w-4" aria-hidden />
					View the post
					<span className="sr-only">(opens in a new tab)</span>
				</a>
			</div>
			<iframe
				src={`${MEET_EXECS_POST}embed/`}
				title="Meet the Exec Team post on Instagram"
				loading="lazy"
				className="h-[560px] w-full rounded-xl border-0 bg-white"
			/>
		</section>
	);
}

function JoinExecCta() {
	return (
		<section
			aria-labelledby="join-exec-heading"
			className={`${surfaceCard} mt-8 grid grid-cols-1 gap-8 p-8 md:p-12 lg:grid-cols-[1fr_auto] lg:items-center`}
		>
			<div>
				<h2
					id="join-exec-heading"
					className={`text-2xl font-semibold tracking-tight md:text-3xl ${textHeading}`}
				>
					Want to help run the club?
				</h2>
				<p className={`max-w-copy mt-4 text-base leading-relaxed ${textMuted}`}>
					Execs plan our discussions, events, and campaigns, and back each other up along the way.
					If you&apos;d like to get involved, send us an application and we&apos;ll reach out when
					positions open.
				</p>
				<p className={`mt-4 text-sm ${textMuted}`}>
					Questions first?{" "}
					<a
						href={`mailto:${EMAIL}`}
						className="text-page-fg hover:text-theme-accent focus-visible:outline-theme-focus rounded-sm underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2"
					>
						{EMAIL}
					</a>
				</p>
			</div>
			<div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
				<a
					href={EXEC_SIGNUP_URL}
					target="_blank"
					rel="noopener noreferrer"
					className={`${pillPrimary} focus-visible:outline-theme-focus inline-flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2`}
				>
					Join the exec team
					<ArrowUpRight className="h-4 w-4" aria-hidden />
					<span className="sr-only">(opens in a new tab)</span>
				</a>
				<Link
					href={MEMBERSHIP_SIGNUP_URL}
					className={`${pillOutline} focus-visible:outline-theme-focus inline-flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2`}
				>
					Become a member
				</Link>
			</div>
		</section>
	);
}

export default function TeamPage() {
	return (
		<DarkPageShell>
			<main className="px-6 pt-28 pb-24">
				<div className="mx-auto max-w-7xl">
					<PageHeader
						eyebrow={`${TEAM_YEAR} executive team`}
						title="Meet the team"
						description="MMHC is run by UBC students who care about men's mental health. Get to know the people behind our discussions, events, and community, and say hi at the next one."
					/>

					{TEAM_GROUPS.map((group) => (
						<section key={group.id} aria-labelledby={`team-${group.id}`} className="mb-16 md:mb-20">
							<div className="border-border mb-8 flex flex-col gap-2 border-b pb-4 md:flex-row md:items-end md:justify-between md:gap-8">
								<h2
									id={`team-${group.id}`}
									className={`text-2xl font-semibold tracking-tight md:text-3xl ${textHeading}`}
								>
									{group.title}
								</h2>
								{group.description && (
									<p className={`text-sm md:text-right ${textMuted}`}>{group.description}</p>
								)}
							</div>
							<ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
								{sortByProfile(group.members).map((member) => (
									<li key={member.name}>
										<TeamMemberCard member={member} />
									</li>
								))}
							</ul>
						</section>
					))}

					<MeetTheExecsPost />

					<JoinExecCta />
				</div>
			</main>
		</DarkPageShell>
	);
}
