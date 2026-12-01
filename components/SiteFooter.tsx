import Image from "next/image";
import Link from "next/link";
import {
	DISCORD_URL,
	EMAIL,
	EXEC_SIGNUP_URL,
	GOOGLE_CALENDAR_URL,
	INSTAGRAM_URL,
	LINK_TREE as LINK_TREE_URL,
	MEMBERSHIP_SIGNUP_URL,
} from "@/app/constants";
import NewsletterSignup from "@/components/newsletter/newsletterSignup";
import ThemeToggle from "@/components/ThemeToggle";
import { textHeading, textMuted, textSubtle } from "@/lib/theme";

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
								alt="UBC MMHC"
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
						<h4 className={`mb-6 text-xs font-semibold tracking-widest uppercase ${textHeading}`}>
							Pillars
						</h4>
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
								<Link href="/feedback" className={linkClass}>
									Anonymous Feedback
								</Link>
							</li>
						</ul>
					</div>

					<div>
						<h4 className={`mb-6 text-xs font-semibold tracking-widest uppercase ${textHeading}`}>
							Connect
						</h4>
						<ul className="space-y-4 text-sm">
							<li>
								<Link href={MEMBERSHIP_SIGNUP_URL} className={linkClass}>
									Become a Member
								</Link>
							</li>
							<li>
								<Link href="/login" className={linkClass}>
									Sign In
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
									Events Calendar
								</a>
							</li>
							<li>
								<a
									href={LINK_TREE_URL}
									target="_blank"
									rel="noopener noreferrer"
									className={linkClass}
								>
									Link Tree
								</a>
							</li>
							<li>
								<a
									href={EXEC_SIGNUP_URL}
									target="_blank"
									rel="noopener noreferrer"
									className={linkClass}
								>
									Join Executive Team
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
					<ThemeToggle showLabel />
				</div>
			</div>
		</footer>
	);
}
