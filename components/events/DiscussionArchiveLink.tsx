import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";

import { discussionArchiveYearHref } from "@/lib/discussionArchive";
import { pillPrimary, surfaceCard, textHeading, textMuted } from "@/lib/theme";

const focusRing =
	"focus-visible:ring-theme-focus focus-visible:ring-offset-page focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none";

/**
 * Points a past discussion series at its matching section of the
 * Discussions & Journaling archive. Renders a note instead of a link when
 * that series' prompts have not been archived yet.
 */
export default function DiscussionArchiveLink({
	archive,
}: {
	archive?: { year?: string; note?: string };
}) {
	if (!archive) return null;

	const description =
		archive.note ??
		(archive.year
			? "Read every question from this series in the Discussion & Journaling archive."
			: "Prompts from this series are not in the archive yet.");

	return (
		<div
			className={`${surfaceCard} flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between`}
		>
			<div className="flex items-start gap-3">
				<span
					className="bg-surface-elevated text-theme-accent flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
					aria-hidden="true"
				>
					<BookOpen className="h-5 w-5" />
				</span>
				<div>
					<p className={`font-semibold ${textHeading}`}>Discussion & Journaling prompts</p>
					<p className={`mt-1 text-sm leading-relaxed ${textMuted}`}>{description}</p>
				</div>
			</div>

			{archive.year && (
				<Link
					href={discussionArchiveYearHref(archive.year)}
					className={`group inline-flex w-full shrink-0 items-center justify-center gap-2 sm:w-auto ${pillPrimary} ${focusRing}`}
				>
					View Discussion & Journaling Prompts
					<ArrowRight
						className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
						aria-hidden="true"
					/>
				</Link>
			)}
		</div>
	);
}
