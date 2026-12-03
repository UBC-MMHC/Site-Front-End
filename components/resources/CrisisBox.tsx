import { Hospital, LifeBuoy } from "lucide-react";
import { CRISIS_LINES, RESOURCES } from "@/app/resources/resourcesData";
import { textHeading, textMuted } from "@/lib/theme";
import ContactLinks from "./ContactLinks";
import ResourceLink from "./ResourceLink";

const NEARBY_CARE_IDS = ["ubc-upcc", "ubc-hospital-ed", "vgh-ed"];

export default function CrisisBox() {
	const nearbyCare = NEARBY_CARE_IDS.map((id) => RESOURCES.find((r) => r.id === id)).filter(
		(r) => r !== undefined
	);

	return (
		<section
			id="help-now"
			aria-labelledby="help-now-heading"
			className="border-semantic-urgent/30 bg-semantic-urgent/[0.04] dark:border-semantic-urgent/45 dark:bg-semantic-urgent/10 scroll-mt-28 rounded-2xl border p-5 sm:p-6 md:p-8"
		>
			<div className="flex items-start gap-3">
				<span className="bg-semantic-urgent/10 dark:bg-semantic-urgent/20 mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full">
					<LifeBuoy className="text-semantic-urgent h-5 w-5 dark:text-[#e9a19c]" aria-hidden />
				</span>
				<div className="min-w-0">
					<h2
						id="help-now-heading"
						className={`text-2xl font-semibold tracking-tight md:text-3xl ${textHeading}`}
					>
						Need help now?
					</h2>
					<p className={`mt-2 text-base leading-relaxed ${textMuted}`}>
						You don&apos;t have to handle this alone. These lines are free, confidential and
						answered by trained people.
					</p>
				</div>
			</div>

			<ul className="mt-6 grid gap-4 md:grid-cols-2">
				{CRISIS_LINES.map((line) => (
					<li key={line.id} className="border-border bg-surface rounded-xl border p-5">
						<p className={`text-sm ${textMuted}`}>{line.situation}</p>
						<p className={`mt-1 font-semibold ${textHeading}`}>{line.name}</p>
						<div className="mt-3">
							<ContactLinks contacts={line.contacts} emphasis />
						</div>
						<p className={`mt-3 text-xs leading-relaxed ${textMuted}`}>{line.detail}</p>
					</li>
				))}
			</ul>

			<div className="border-semantic-urgent/20 dark:border-semantic-urgent/30 mt-8 border-t pt-6">
				<h3 className={`flex items-center gap-2 text-lg font-semibold ${textHeading}`}>
					<Hospital className="text-fg-muted h-5 w-5 shrink-0" aria-hidden />
					Urgent or emergency care near UBC
				</h3>
				<p className={`mt-1 text-sm leading-relaxed ${textMuted}`}>
					For a life-threatening emergency, call 9-1-1. The UBC Urgent and Primary Care Centre also
					sees new or worsening mental health concerns that aren&apos;t life-threatening.
				</p>
				<ul className="mt-4 grid gap-3 md:grid-cols-3">
					{nearbyCare.map((place) => (
						<li
							key={place.id}
							className="border-border bg-surface flex min-w-0 flex-col rounded-xl border p-4"
						>
							<p className={`text-sm font-semibold ${textHeading}`}>{place.name}</p>
							{place.hours && (
								<p className="text-page-fg mt-1 text-sm">
									<span className="sr-only">Hours: </span>
									{place.hours}
								</p>
							)}
							{place.location && (
								<p className={`mt-1 text-sm ${textMuted}`}>
									<span className="sr-only">Location: </span>
									{place.location}
								</p>
							)}
							<div className="mt-auto pt-3">
								<ResourceLink href={place.url}>
									Details<span className="sr-only">: {place.name}</span>
								</ResourceLink>
							</div>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}
