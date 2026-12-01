import type { Metadata } from "next";
import FeedbackForm from "@/components/feedback/FeedbackForm";
import FeedbackPrivacyNote from "@/components/feedback/FeedbackPrivacyNote";
import DarkPageShell from "@/components/layout/DarkPageShell";
import PageHeader from "@/components/layout/PageHeader";
import { getRecentEventOptions } from "@/lib/feedbackEvents";

export const metadata: Metadata = {
	title: "Anonymous Feedback | UBC Men's Mental Health Club",
	description:
		"Share anonymous feedback about a UBC MMHC event or the club. No sign-in, and we don't store your name, email or IP address.",
};

export default async function FeedbackPage() {
	const recentEvents = await getRecentEventOptions();

	return (
		<DarkPageShell>
			<main className="px-4 pt-28 pb-24 sm:px-6">
				<div className="max-w-wide mx-auto w-full min-w-0">
					<PageHeader
						eyebrow="Anonymous"
						title="Share your feedback"
						description="Tell us what worked, what didn't, and what you'd like to see next. It takes a minute, and you don't need to sign in."
					/>

					{/* Privacy note comes first in reading order; on desktop it sits in the right column. */}
					<div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start lg:gap-10">
						<aside className="min-w-0 lg:sticky lg:top-28 lg:col-start-2 lg:row-start-1">
							<FeedbackPrivacyNote />
						</aside>
						<div className="min-w-0 lg:col-start-1 lg:row-start-1">
							<FeedbackForm recentEvents={recentEvents} />
						</div>
					</div>
				</div>
			</main>
		</DarkPageShell>
	);
}
