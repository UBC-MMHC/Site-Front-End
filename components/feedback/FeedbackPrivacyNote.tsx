import { LifeBuoy, ShieldCheck } from "lucide-react";
import { accentIcon, surfaceCard, textHeading, textMuted } from "@/lib/theme";

const linkClass =
	"font-semibold text-page-fg underline decoration-theme-accent-muted underline-offset-4 hover:decoration-theme-accent";

export default function FeedbackPrivacyNote() {
	return (
		<div className="space-y-4">
			<section aria-labelledby="feedback-privacy-heading" className={`p-6 ${surfaceCard}`}>
				<div className="mb-3 flex items-center gap-2">
					<ShieldCheck className={`h-5 w-5 ${accentIcon}`} aria-hidden />
					<h2 id="feedback-privacy-heading" className={`text-base font-semibold ${textHeading}`}>
						It&apos;s anonymous
					</h2>
				</div>
				<ul className={`list-disc space-y-2 pl-5 text-sm leading-relaxed ${textMuted}`}>
					<li>
						We don&apos;t store your name, email or IP address, and feedback isn&apos;t linked to
						your account, even if you&apos;re signed in.
					</li>
					<li>Please don&apos;t include personal details about yourself or anyone else.</li>
					<li>The exec team reads every response to improve our events and programming.</li>
				</ul>
			</section>

			<section
				aria-labelledby="feedback-crisis-heading"
				className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-6"
			>
				<div className="mb-3 flex items-center gap-2">
					<LifeBuoy className="h-5 w-5 text-amber-700 dark:text-amber-400" aria-hidden />
					<h2 id="feedback-crisis-heading" className={`text-base font-semibold ${textHeading}`}>
						Not for emergencies
					</h2>
				</div>
				<p className={`text-sm leading-relaxed ${textMuted}`}>
					This form isn&apos;t monitored for urgent messages. If you&apos;re struggling or thinking
					about suicide, call or text{" "}
					<a href="tel:988" className={linkClass}>
						9-8-8
					</a>{" "}
					any time. In an emergency, call{" "}
					<a href="tel:911" className={linkClass}>
						9-1-1
					</a>
					.
				</p>
			</section>
		</div>
	);
}
