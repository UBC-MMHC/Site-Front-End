import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Instagram, Linkedin } from "lucide-react";
import { BLOG_POSTS } from "@/app/blog/blogData";
import type { TeamMember } from "@/app/team/teamData";
import { surfaceCard, textHeading, textMuted } from "@/lib/theme";

/** Calm avatar tints built from the brand accents; picked per name so the grid has variety. */
const AVATAR_TONES = [
	"bg-theme-accent/10 text-theme-accent ring-theme-accent/20",
	"bg-accent-sage/20 text-primary ring-accent-sage/40 dark:text-accent-sage",
	"bg-accent-gold/20 text-page-fg ring-accent-gold/40 dark:bg-accent-gold/10 dark:text-accent-gold dark:ring-accent-gold/30",
] as const;

function initialsFor(name: string): string {
	const words = name.trim().split(/\s+/).filter(Boolean);
	if (words.length === 0) return "?";
	const first = words[0][0] ?? "";
	const last = words.length > 1 ? (words[words.length - 1][0] ?? "") : "";
	return `${first}${last}`.toUpperCase();
}

function toneFor(name: string): string {
	let hash = 0;
	for (const char of name) hash = (hash * 31 + char.charCodeAt(0)) | 0;
	return AVATAR_TONES[Math.abs(hash) % AVATAR_TONES.length];
}

function Avatar({ member }: { member: TeamMember }) {
	const frame = "relative h-20 w-20 shrink-0 overflow-hidden rounded-full ring-1";

	if (member.photo) {
		return (
			<div className={`${frame} ring-border`}>
				<Image
					src={member.photo}
					alt={`Photo of ${member.name}`}
					fill
					sizes="80px"
					className="object-cover"
				/>
			</div>
		);
	}

	return (
		<div
			className={`${frame} ${toneFor(member.name)} flex items-center justify-center`}
			aria-hidden
		>
			<span className="font-heading text-2xl font-semibold tracking-tight">
				{initialsFor(member.name)}
			</span>
		</div>
	);
}

const socialLink =
	"text-fg-muted hover:text-page-fg focus-visible:outline-theme-focus inline-flex h-9 w-9 items-center justify-center rounded-full border border-border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2";

export default function TeamMemberCard({ member }: { member: TeamMember }) {
	const meta = [member.pronouns, member.program].filter(Boolean).join(" · ");
	const posts = (member.blogSlugs ?? [])
		.map((slug) => BLOG_POSTS.find((post) => post.slug === slug))
		.filter((post) => post !== undefined);
	const hasSocials = Boolean(member.instagram || member.linkedin);

	return (
		<article className={`${surfaceCard} flex h-full flex-col p-6`}>
			<div className="flex items-center gap-4">
				<Avatar member={member} />
				<div className="min-w-0">
					<h3 className={`text-lg leading-snug font-semibold ${textHeading}`}>{member.name}</h3>
					<p className="text-theme-accent mt-0.5 text-sm font-medium">{member.role}</p>
					{meta && <p className={`mt-1 text-xs ${textMuted}`}>{meta}</p>}
				</div>
			</div>

			{member.intro ? (
				<p className={`mt-5 text-sm leading-relaxed ${textMuted}`}>{member.intro}</p>
			) : (
				<p className={`mt-5 text-sm leading-relaxed italic ${textMuted}`}>Intro coming soon.</p>
			)}

			{member.favouriteStrategy && (
				<dl className="bg-surface-elevated mt-4 rounded-xl px-4 py-3">
					<dt className={`text-xs font-medium ${textMuted}`}>Favourite mental health strategy</dt>
					<dd className={`mt-0.5 text-sm ${textHeading}`}>{member.favouriteStrategy}</dd>
				</dl>
			)}

			{(posts.length > 0 || hasSocials) && (
				<div className="mt-auto pt-5">
					<div className="border-border flex flex-wrap items-end justify-between gap-3 border-t pt-4">
						{posts.length > 0 && (
							<div className="min-w-0">
								<p className={`text-xs ${textMuted}`}>From the blog</p>
								<ul className="mt-1 space-y-1">
									{posts.map((post) => (
										<li key={post.slug}>
											<Link
												href={`/blog/${post.slug}`}
												className="text-page-fg hover:text-theme-accent focus-visible:outline-theme-focus rounded-sm text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
											>
												{post.title}
												<ArrowRight
													className="ml-1 inline-block h-3.5 w-3.5 align-[-2px]"
													aria-hidden
												/>
											</Link>
										</li>
									))}
								</ul>
							</div>
						)}
						{hasSocials && (
							<div className="flex gap-2">
								{member.instagram && (
									<a
										href={member.instagram}
										target="_blank"
										rel="noopener noreferrer"
										aria-label={`${member.name} on Instagram (opens in a new tab)`}
										className={socialLink}
									>
										<Instagram className="h-4 w-4" aria-hidden />
									</a>
								)}
								{member.linkedin && (
									<a
										href={member.linkedin}
										target="_blank"
										rel="noopener noreferrer"
										aria-label={`${member.name} on LinkedIn (opens in a new tab)`}
										className={socialLink}
									>
										<Linkedin className="h-4 w-4" aria-hidden />
									</a>
								)}
							</div>
						)}
					</div>
				</div>
			)}
		</article>
	);
}
