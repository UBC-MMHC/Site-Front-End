import Image from "next/image";
import Link from "next/link";
import {
	DISCORD_URL,
	EMAIL,
	GOOGLE_CALENDAR_URL,
	INSTAGRAM_URL,
	LINKEDIN_URL,
	MEMBERSHIP_SIGNUP_URL,
} from "@/app/constants";
import NewsletterSignup from "@/components/newsletter/newsletterSignup";
import { textHeading, textMuted, textSubtle } from "@/lib/theme";

const GITHUB_REPOS = [
	{ href: "https://github.com/UBC-MMHC/Site-Front-End", label: "Front end" },
	{ href: "https://github.com/UBC-MMHC/Site-Back-End", label: "Back end" },
];

function GitHubMark() {
	return (
		<svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
			<path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
		</svg>
	);
}

const linkClass = `inline-block text-sm ${textMuted} transition-colors duration-300 hover:text-page-fg`;

export default function SiteFooter() {
	return (
		<footer className="border-border bg-page relative z-10 overflow-hidden border-t pt-32 pb-12">
			<div className="pointer-events-none absolute top-1/2 left-1/2 w-full -translate-x-1/2 -translate-y-1/2 text-center select-none">
				<span className="text-theme-watermark/70 dark:text-theme-watermark/50 text-[18vw] leading-none font-bold tracking-tighter whitespace-nowrap">
					MMHC
				</span>
			</div>

			<div className="relative z-10 mx-auto max-w-7xl px-6">
				<div className="mb-24 grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
					<div className="min-w-0 md:col-span-2 lg:col-span-2">
						<div className="mb-4 flex items-center gap-3">
							<Image
								src="/MMHC_cropped_logo.png"
								alt=""
								width={32}
								height={32}
								className="rounded-full"
							/>
							<span className={`text-2xl font-semibold tracking-tighter ${textHeading}`}>
								UBC MMHC
							</span>
						</div>
						<p className={`mb-6 w-full max-w-[24rem] text-sm leading-relaxed ${textMuted}`}>
							Subscribe to our weekly newsletter for events, updates, and news from the club.
						</p>
						<NewsletterSignup layout="pill" />
					</div>

					<div>
						<h2 className={`mb-6 text-xs font-semibold tracking-widest uppercase ${textHeading}`}>
							Pillars
						</h2>
						<ul className="space-y-4 text-sm">
							<li>
								<Link href="/#pillars" className={linkClass}>
									Community
								</Link>
							</li>
							<li>
								<Link href="/#pillars" className={linkClass}>
									Grit
								</Link>
							</li>
							<li>
								<Link href="/#pillars" className={linkClass}>
									Growth
								</Link>
							</li>
							<li>
								<Link href="/about" className={linkClass}>
									About Us
								</Link>
							</li>
							<li>
								<Link href="/resources" className={linkClass}>
									Resources
								</Link>
							</li>
							<li>
								<Link href="/feedback" className={linkClass}>
									Anonymous Feedback
								</Link>
							</li>
						</ul>
					</div>

					<div>
						<h2 className={`mb-6 text-xs font-semibold tracking-widest uppercase ${textHeading}`}>
							Connect
						</h2>
						<ul className="space-y-4 text-sm">
							<li>
								<Link href={MEMBERSHIP_SIGNUP_URL} className={linkClass}>
									Become a Member
								</Link>
							</li>
							<li>
								<a
									href={INSTAGRAM_URL}
									target="_blank"
									rel="noopener noreferrer"
									className={linkClass}
								>
									Instagram
								</a>
							</li>
							<li>
								<a
									href={DISCORD_URL}
									target="_blank"
									rel="noopener noreferrer"
									className={linkClass}
								>
									Discord
								</a>
							</li>
							<li>
								<a
									href={LINKEDIN_URL}
									target="_blank"
									rel="noopener noreferrer"
									className={linkClass}
								>
									LinkedIn
								</a>
							</li>
							<li>
								<a href={`mailto:${EMAIL}`} className={linkClass}>
									Email Us
								</a>
							</li>
							<li>
								<a
									href={GOOGLE_CALENDAR_URL}
									target="_blank"
									rel="noopener noreferrer"
									className={linkClass}
								>
									Add to Google Calendar
								</a>
							</li>
						</ul>
					</div>
				</div>

				<div className="border-border flex flex-col items-center justify-between gap-4 border-t pt-8 sm:flex-row">
					<p className={`text-center text-xs font-medium sm:text-left ${textSubtle}`}>
						&copy; {new Date().getFullYear()} UBC Men&apos;s Mental Health Club. Community. Grit.
						Growth.
					</p>
					<div className="flex items-center gap-5">
						{GITHUB_REPOS.map((repo) => (
							<a
								key={repo.href}
								href={repo.href}
								target="_blank"
								rel="noopener noreferrer"
								aria-label={`GitHub: ${repo.label} repository`}
								title={`${repo.label} on GitHub`}
								className={`flex items-center gap-1.5 text-xs font-medium ${textSubtle} hover:text-page-fg transition-colors duration-300`}
							>
								<GitHubMark />
								{repo.label}
							</a>
						))}
					</div>
				</div>
			</div>
		</footer>
	);
}
