"use client";

import { useState } from "react";
import Image from "next/image";
import { PlayCircle } from "lucide-react";

/**
 * Instagram reel embed that only loads Instagram's iframe after the visitor asks for it,
 * so the page stays fast and no third-party content loads by default.
 */
export default function InstagramReel({
	shortcode,
	title,
	poster,
}: {
	shortcode: string;
	title: string;
	poster?: string;
}) {
	const [loaded, setLoaded] = useState(false);

	if (loaded) {
		return (
			<div className="border-border mx-auto w-full max-w-[400px] overflow-hidden rounded-2xl border bg-white">
				<iframe
					src={`https://www.instagram.com/reel/${shortcode}/embed/`}
					title={`Instagram video: ${title}`}
					className="h-[680px] w-full"
					loading="lazy"
					allow="autoplay; encrypted-media; picture-in-picture"
					allowFullScreen
				/>
			</div>
		);
	}

	return (
		<button
			type="button"
			onClick={() => setLoaded(true)}
			className="group border-border bg-surface-elevated focus-visible:ring-theme-focus focus-visible:ring-offset-page relative mx-auto block aspect-[9/16] w-full max-w-[320px] overflow-hidden rounded-2xl border focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
		>
			{poster && (
				<Image src={poster} alt="" fill sizes="320px" className="object-cover opacity-80" />
			)}
			<span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
			<span className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-2 p-5 text-white">
				<PlayCircle
					className="h-12 w-12 transition-transform group-hover:scale-110"
					aria-hidden="true"
				/>
				<span className="text-sm font-semibold">Play video</span>
				<span className="text-xs text-white/80">Loads from Instagram</span>
			</span>
		</button>
	);
}
