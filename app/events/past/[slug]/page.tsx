import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarDays, Instagram, MapPin, Users } from "lucide-react";

import DiscussionArchiveLink from "@/components/events/DiscussionArchiveLink";
import InstagramReel from "@/components/events/InstagramReel";
import PhotoCarousel from "@/components/events/PhotoCarousel";
import DarkPageShell from "@/components/layout/DarkPageShell";
import { formatEventDate, formatEventDates } from "@/lib/pastEvents";
import { getPastEvent, pastEvents } from "@/lib/pastEventsData";
import { pillOutline, pillPrimary, textHeading, textMuted, textSubtle } from "@/lib/theme";

interface Props {
	params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
	return pastEvents.map((event) => ({ slug: event.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { slug } = await params;
	const event = getPastEvent(slug);
	if (!event) return {};

	const title = `${event.title} | Past Events | UBC Men's Mental Health Club`;
	const cover = event.photos[0];

	return {
		title,
		description: event.description,
		alternates: { canonical: `/events/past/${event.id}` },
		openGraph: {
			title: event.title,
			description: event.description,
			type: "article",
			url: `/events/past/${event.id}`,
			images: cover
				? [{ url: cover.src, width: cover.width, height: cover.height, alt: cover.alt }]
				: [],
		},
		twitter: {
			card: cover ? "summary_large_image" : "summary",
			title: event.title,
			description: event.description,
		},
	};
}

export default async function PastEventPage({ params }: Props) {
	const { slug } = await params;
	const event = getPastEvent(slug);
	if (!event) notFound();

	// A reel's poster frame is often the event's only photo: show it once, as the video.
	const photos = event.photos.filter((photo) => photo.src !== event.reel?.poster);
	const videoInSidebar = Boolean(event.reel) && photos.length > 0;

	// Posts already linked from the sessions list don't need their own button as well.
	const sessionUrls = new Set(event.sessions?.map((session) => session.instagramUrl));
	const otherUrls = event.instagramUrls.filter((url) => !sessionUrls.has(url));
	const instagramButtons = otherUrls.length > 0 ? otherUrls : event.instagramUrls.slice(0, 1);

	const position = pastEvents.findIndex((item) => item.id === event.id);
	const newer = position > 0 ? pastEvents[position - 1] : undefined;
	const older = position < pastEvents.length - 1 ? pastEvents[position + 1] : undefined;

	return (
		<DarkPageShell>
			<main className="px-6 pt-28 pb-24">
				<article className="max-w-wide mx-auto">
					<Link
						href="/events/past"
						className={`focus-visible:ring-theme-focus mb-8 inline-flex items-center gap-2 rounded text-sm font-medium focus-visible:ring-2 focus-visible:outline-none ${textMuted} hover:text-page-fg`}
					>
						<ArrowLeft className="h-4 w-4" aria-hidden="true" />
						All past events
					</Link>

					<header className="mb-8 space-y-4">
						<p className={`text-xs font-semibold tracking-wide uppercase ${textSubtle}`}>
							{event.category}
						</p>
						<h1 className={`text-3xl font-semibold tracking-tight md:text-5xl ${textHeading}`}>
							{event.title}
						</h1>
						<dl
							className={`flex flex-col gap-2 text-sm sm:flex-row sm:flex-wrap sm:gap-x-6 ${textMuted}`}
						>
							<div className="flex items-center gap-2">
								<dt>
									<CalendarDays className="h-4 w-4" aria-hidden="true" />
									<span className="sr-only">Date</span>
								</dt>
								<dd>
									<time dateTime={event.date}>{formatEventDates(event)}</time>
									{event.dateSource === "post" && (
										<span className={textSubtle}>
											{" "}
											(date of the Instagram post; exact event date not stated)
										</span>
									)}
								</dd>
							</div>
							{event.location && (
								<div className="flex items-center gap-2">
									<dt>
										<MapPin className="h-4 w-4" aria-hidden="true" />
										<span className="sr-only">Location</span>
									</dt>
									<dd>{event.location}</dd>
								</div>
							)}
							{event.partners && event.partners.length > 0 && (
								<div className="flex items-center gap-2">
									<dt>
										<Users className="h-4 w-4" aria-hidden="true" />
										<span className="sr-only">Run with</span>
									</dt>
									<dd>With {event.partners.join(", ")}</dd>
								</div>
							)}
						</dl>
					</header>

					<div
						className={`grid gap-10 ${videoInSidebar ? "lg:grid-cols-[minmax(0,1fr)_320px]" : ""}`}
					>
						<div className="min-w-0 space-y-8">
							{photos.length > 0 ? (
								<PhotoCarousel photos={photos} title={event.title} />
							) : (
								event.reel && (
									<InstagramReel
										shortcode={event.reel.shortcode}
										title={event.title}
										poster={event.reel.poster}
									/>
								)
							)}

							<DiscussionArchiveLink archive={event.discussionArchive} />

							<section aria-labelledby="about-event" className="space-y-4">
								<h2 id="about-event" className={`text-xl font-semibold ${textHeading}`}>
									About this event
								</h2>
								<p className={`text-base leading-relaxed md:text-lg ${textMuted}`}>
									{event.description}
								</p>
							</section>

							{event.sessions && event.sessions.length > 0 && (
								<section aria-labelledby="event-sessions" className="space-y-4">
									<h2 id="event-sessions" className={`text-xl font-semibold ${textHeading}`}>
										Sessions
									</h2>
									<ol className="border-border divide-border divide-y rounded-2xl border">
										{event.sessions.map((session) => (
											<li
												key={`${session.date}-${session.title}`}
												className="flex flex-col gap-1 px-5 py-3 sm:flex-row sm:items-baseline sm:gap-6"
											>
												<time
													dateTime={session.date}
													className={`w-32 shrink-0 text-sm ${textSubtle}`}
												>
													{formatEventDate(session.date, "short")}
												</time>
												{session.instagramUrl ? (
													<a
														href={session.instagramUrl}
														target="_blank"
														rel="noopener noreferrer"
														className={`inline-flex items-center gap-2 font-medium underline-offset-4 hover:underline ${textHeading}`}
													>
														{session.title}
														<Instagram
															className={`h-3.5 w-3.5 shrink-0 ${textSubtle}`}
															aria-hidden="true"
														/>
														<span className="sr-only"> (Instagram post, opens in a new tab)</span>
													</a>
												) : (
													<span className={`font-medium ${textHeading}`}>{session.title}</span>
												)}
											</li>
										))}
									</ol>
								</section>
							)}

							<div className="flex flex-wrap gap-3">
								{instagramButtons.map((url, i) => (
									<a
										key={url}
										href={url}
										target="_blank"
										rel="noopener noreferrer"
										className={`inline-flex items-center gap-2 ${i === 0 ? pillPrimary : pillOutline}`}
									>
										<Instagram className="h-4 w-4" aria-hidden="true" />
										{i === 0 ? "View on Instagram" : `Instagram post ${i + 1}`}
										<span className="sr-only"> (opens in a new tab)</span>
									</a>
								))}
							</div>
						</div>

						{videoInSidebar && event.reel && (
							<aside aria-labelledby="event-video" className="space-y-3">
								<h2 id="event-video" className={`text-xl font-semibold ${textHeading}`}>
									Video
								</h2>
								<InstagramReel
									shortcode={event.reel.shortcode}
									title={event.title}
									poster={event.reel.poster}
								/>
							</aside>
						)}
					</div>

					{(newer || older) && (
						<nav
							aria-label="More past events"
							className="border-border mt-16 grid gap-4 border-t pt-8 sm:grid-cols-2"
						>
							{older ? (
								<Link
									href={`/events/past/${older.id}`}
									className={`focus-visible:ring-theme-focus group rounded-xl p-2 focus-visible:ring-2 focus-visible:outline-none`}
								>
									<span className={`flex items-center gap-2 text-sm ${textSubtle}`}>
										<ArrowLeft className="h-4 w-4" aria-hidden="true" /> Previous event
									</span>
									<span className={`mt-1 block font-semibold group-hover:underline ${textHeading}`}>
										{older.title}
									</span>
								</Link>
							) : (
								<span />
							)}
							{newer && (
								<Link
									href={`/events/past/${newer.id}`}
									className={`focus-visible:ring-theme-focus group rounded-xl p-2 text-right focus-visible:ring-2 focus-visible:outline-none`}
								>
									<span className={`flex items-center justify-end gap-2 text-sm ${textSubtle}`}>
										Next event <ArrowRight className="h-4 w-4" aria-hidden="true" />
									</span>
									<span className={`mt-1 block font-semibold group-hover:underline ${textHeading}`}>
										{newer.title}
									</span>
								</Link>
							)}
						</nav>
					)}
				</article>
			</main>
		</DarkPageShell>
	);
}
