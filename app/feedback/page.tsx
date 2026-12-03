import type { Metadata } from "next";
import FeedbackForm from "@/components/feedback/FeedbackForm";
import FeedbackPrivacyNote from "@/components/feedback/FeedbackPrivacyNote";
import DarkPageShell from "@/components/layout/DarkPageShell";
import PageHeader from "@/components/layout/PageHeader";

export const metadata: Metadata = {
	title: "Anonymous Feedback",
	description:
		"Share anonymous feedback about the UBC MMHC website, an event or the club. No sign-in, and we don't store your name, email or IP address.",
};

export default function FeedbackPage() {
	return (
		<DarkPageShell>
			<main className="px-4 pt-28 pb-24 sm:px-6">
				<div className="max-w-wide mx-auto w-full min-w-0">
					<PageHeader
						title="Help us improve the site"
						description="Tell us what's broken, what's confusing, or what you'd like to see next on the website. You can also share feedback about an event or the club. It takes a minute, and you don't need to sign in."
					/>

					{/* Form comes first in reading order; on desktop the privacy note sits in the right column. */}
					<div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start lg:gap-10">
						<div className="min-w-0">
							<FeedbackForm />
						</div>
						<aside className="min-w-0 lg:sticky lg:top-28">
							<FeedbackPrivacyNote />
						</aside>
					</div>
				</div>
			</main>
		</DarkPageShell>
	);
}
