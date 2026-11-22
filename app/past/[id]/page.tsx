import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, Instagram, Images } from "lucide-react";

import DarkPageShell from "@/components/layout/DarkPageShell";
import { pastEvents } from "@/lib/pastEvents";
import { textHeading, textMuted, textSubtle } from "@/lib/theme";

export function generateStaticParams() {
	return pastEvents.map((event) => ({
		id: event.id,
	}));
}

export default async function PastEventPage({ params }: { params: Promise<{ id: string }> }) {
	const { id } = await params;

	const event = pastEvents.find((item) => item.id === id);

	if (!event) {
		notFound();
	}

	const formattedDate = event.date
		? new Date(`${event.date}T12:00:00`).toLocaleDateString("en-CA", {
				month: "long",
				day: "numeric",
				year: "numeric",
				timeZone: "America/Vancouver",
			})
		: "Date to be confirmed";

	const photos = [...(event.imageUrl ? [event.imageUrl] : []), ...(event.photos ?? [])];

	return (
		<DarkPageShell>
			<main className="px-6 pt-28 pb-24">
				<div className="mx-auto max-w-5xl">
					<Link
						href="/past"
						className={`mb-10 inline-flex items-center gap-2 text-sm font-medium ${textMuted} hover:underline`}
					>
						<ArrowLeft size={18} />
						Back to Past Events
					</Link>

					<header className="mb-10 space-y-5">
						<span className="bg-pill text-pill-fg inline-block rounded-full px-4 py-2 text-sm font-medium">
							{event.category}
						</span>

						<h1 className={`text-4xl font-bold md:text-5xl ${textHeading}`}>{event.title}</h1>

						<div className={`flex items-center gap-2 ${textMuted}`}>
							<CalendarDays size={18} />
							<span>{formattedDate}</span>
						</div>
					</header>

					<section className="mb-12">
						{photos.length > 0 ? (
							<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
								{photos.map((photo, index) => (
									<div
										key={`${photo}-${index}`}
										className="bg-surface-elevated relative aspect-[4/3] overflow-hidden rounded-2xl"
									>
										<Image
											src={photo}
											alt={`${event.title} photo ${index + 1}`}
											fill
											sizes="(max-width: 640px) 100vw, 50vw"
											className="object-contain"
										/>
									</div>
								))}
							</div>
						) : (
							<div className="border-border bg-surface-elevated flex aspect-[16/7] flex-col items-center justify-center gap-3 rounded-2xl border border-dashed">
								<Images size={42} className="text-theme-accent-muted" />
								<p className={`text-sm ${textSubtle}`}>Event photos coming soon</p>
							</div>
						)}
					</section>

					<section className="mb-10">
						<h2 className={`mb-4 text-2xl font-semibold ${textHeading}`}>About This Event</h2>

						<p className={`text-lg leading-relaxed whitespace-pre-line ${textMuted}`}>
							{event.description}
						</p>
					</section>

					{event.instagramUrl && (
						<section className="border-border border-t pt-8">
							<h2 className={`mb-4 text-xl font-semibold ${textHeading}`}>Event Highlights</h2>

							<a
								href={event.instagramUrl}
								target="_blank"
								rel="noopener noreferrer"
								className="bg-pill text-pill-fg inline-flex items-center gap-2 rounded-full px-6 py-3 font-medium hover:opacity-90"
							>
								<Instagram size={19} />
								View on Instagram
							</a>
						</section>
					)}
				</div>
			</main>
		</DarkPageShell>
	);
}
