import { ShieldCheck } from "lucide-react";
import { accentIcon, surfaceCard, textHeading, textMuted } from "@/lib/theme";

export default function FeedbackPrivacyNote() {
	return (
		<section aria-labelledby="feedback-privacy-heading" className={`p-6 ${surfaceCard}`}>
			<div className="mb-3 flex items-center gap-2">
				<ShieldCheck className={`h-5 w-5 ${accentIcon}`} aria-hidden />
				<h2 id="feedback-privacy-heading" className={`text-base font-semibold ${textHeading}`}>
					It&apos;s anonymous
				</h2>
			</div>
			<ul className={`list-disc space-y-2 pl-5 text-sm leading-relaxed ${textMuted}`}>
				<li>
					We don&apos;t store your name, email or IP address, and feedback isn&apos;t linked to your
					account, even if you&apos;re signed in.
				</li>
				<li>Please don&apos;t include personal details about yourself or anyone else.</li>
				<li>The exec team reads every response to improve our website, events and programming.</li>
			</ul>
		</section>
	);
}
