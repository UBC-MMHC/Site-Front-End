"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

import type { PastEventPhoto } from "@/lib/pastEvents";

const focusRing =
	"focus-visible:ring-theme-focus focus-visible:ring-offset-page focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none";

/**
 * Swipeable photo carousel: native scroll-snap for touch, buttons and arrow keys for
 * mouse and keyboard, and thumbnails to jump to a photo.
 */
export default function PhotoCarousel({
	photos,
	title,
}: {
	photos: PastEventPhoto[];
	title: string;
}) {
	const trackRef = useRef<HTMLDivElement>(null);
	const [index, setIndex] = useState(0);
	const count = photos.length;

	const goTo = useCallback(
		(next: number) => {
			const track = trackRef.current;
			if (!track) return;
			const clamped = Math.max(0, Math.min(count - 1, next));
			track.scrollTo({ left: clamped * track.clientWidth, behavior: "smooth" });
		},
		[count]
	);

	useEffect(() => {
		const track = trackRef.current;
		if (!track) return;
		const onScroll = () => {
			const next = Math.round(track.scrollLeft / Math.max(track.clientWidth, 1));
			setIndex((current) => (current === next ? current : next));
		};
		track.addEventListener("scroll", onScroll, { passive: true });
		return () => track.removeEventListener("scroll", onScroll);
	}, []);

	if (count === 0) return null;

	return (
		<section
			aria-roledescription="carousel"
			aria-label={`${title} photos`}
			className="space-y-3"
			onKeyDown={(event) => {
				if (event.key === "ArrowRight") {
					event.preventDefault();
					goTo(index + 1);
				} else if (event.key === "ArrowLeft") {
					event.preventDefault();
					goTo(index - 1);
				}
			}}
		>
			<div className="bg-surface-elevated border-border relative overflow-hidden rounded-2xl border">
				<div
					ref={trackRef}
					tabIndex={0}
					aria-label={count > 1 ? "Photos, use the arrow keys to browse" : undefined}
					className={`flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${focusRing} rounded-2xl`}
				>
					{photos.map((photo, i) => (
						<div
							key={photo.src}
							role="group"
							aria-roledescription="slide"
							aria-label={`${i + 1} of ${count}`}
							aria-hidden={i !== index}
							className="relative aspect-[4/5] w-full shrink-0 snap-center sm:aspect-[4/3]"
						>
							<Image
								src={photo.src}
								alt={photo.alt}
								fill
								sizes="(max-width: 1024px) 100vw, 960px"
								className="object-contain"
								loading={i === 0 ? "eager" : "lazy"}
								fetchPriority={i === 0 ? "high" : undefined}
							/>
						</div>
					))}
				</div>

				{count > 1 && (
					<>
						<button
							type="button"
							onClick={() => goTo(index - 1)}
							disabled={index === 0}
							aria-label="Previous photo"
							className={`bg-surface/90 text-page-fg border-border absolute top-1/2 left-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border shadow-sm backdrop-blur-sm transition-opacity disabled:opacity-0 ${focusRing}`}
						>
							<ChevronLeft className="h-5 w-5" aria-hidden="true" />
						</button>
						<button
							type="button"
							onClick={() => goTo(index + 1)}
							disabled={index === count - 1}
							aria-label="Next photo"
							className={`bg-surface/90 text-page-fg border-border absolute top-1/2 right-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border shadow-sm backdrop-blur-sm transition-opacity disabled:opacity-0 ${focusRing}`}
						>
							<ChevronRight className="h-5 w-5" aria-hidden="true" />
						</button>
						<p
							className="absolute right-3 bottom-3 rounded-full bg-black/65 px-3 py-1 text-xs font-medium text-white"
							aria-live="polite"
						>
							{index + 1} / {count}
						</p>
					</>
				)}
			</div>

			{count > 1 && (
				<ul className="flex gap-2 overflow-x-auto pb-1" aria-label="Choose a photo">
					{photos.map((photo, i) => (
						<li key={photo.src} className="shrink-0">
							<button
								type="button"
								onClick={() => goTo(i)}
								aria-label={`Show photo ${i + 1}`}
								aria-current={i === index ? "true" : undefined}
								className={`relative block h-16 w-16 overflow-hidden rounded-lg border-2 transition-opacity ${
									i === index
										? "border-theme-accent opacity-100"
										: "border-transparent opacity-60 hover:opacity-100"
								} ${focusRing}`}
							>
								<Image src={photo.src} alt="" fill sizes="64px" className="object-cover" />
							</button>
						</li>
					))}
				</ul>
			)}
		</section>
	);
}
