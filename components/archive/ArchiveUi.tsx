import { BookOpen, MessagesSquare, NotebookPen } from "lucide-react";
import type { ArchiveType } from "@/app/events/archive/archiveData";
import { ARCHIVE_TYPE_LABELS } from "@/app/events/archive/archiveData";
import { escapeRegExp } from "./archiveUtils";

/** Shared focus ring for buttons and links on the archive page. */
export const focusRing =
	"focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-theme-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page";

/** Keeps the smaller count digits on the same visual centre line as the filter label. */
export const countAlignment = "translate-y-[1.5px]";

export const TYPE_STYLES: Record<ArchiveType, { badge: string; dot: string }> = {
	discussion: {
		badge:
			"border-theme-accent-muted/30 bg-theme-accent/[0.07] text-theme-accent dark:border-theme-accent-muted/40 dark:bg-theme-accent/10",
		dot: "bg-theme-accent",
	},
	journaling: {
		badge:
			"border-[#4f7d5b]/30 bg-[#7ba882]/15 text-[#365c41] dark:border-[#7ba882]/40 dark:bg-[#7ba882]/15 dark:text-[#a9d3b1]",
		dot: "bg-[#5d9268] dark:bg-[#8fc19a]",
	},
	"book-talk": {
		badge:
			"border-[#b07a45]/30 bg-[#d4a574]/20 text-[#7a4e22] dark:border-[#d4a574]/40 dark:bg-[#d4a574]/15 dark:text-[#ecc89f]",
		dot: "bg-[#c08850] dark:bg-[#e0b27f]",
	},
};

const TYPE_ICONS = {
	discussion: MessagesSquare,
	journaling: NotebookPen,
	"book-talk": BookOpen,
} as const;

export function TypeIcon({ type, className }: { type: ArchiveType; className?: string }) {
	const Icon = TYPE_ICONS[type];
	return <Icon className={className} aria-hidden />;
}

export function TypeBadge({ type }: { type: ArchiveType }) {
	return (
		<span
			className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${TYPE_STYLES[type].badge}`}
		>
			<TypeIcon type={type} className="h-3.5 w-3.5" />
			{ARCHIVE_TYPE_LABELS[type].singular}
		</span>
	);
}

export function Highlight({ text, terms }: { text: string; terms: string[] }) {
	if (!terms.length) return <>{text}</>;
	const pattern = new RegExp(`(${terms.map(escapeRegExp).join("|")})`, "gi");
	const parts = text.split(pattern);
	return (
		<>
			{parts.map((part, i) =>
				i % 2 === 1 ? (
					<mark
						key={i}
						className="text-page-fg rounded-sm bg-amber-200/80 px-0.5 dark:bg-amber-400/30"
					>
						{part}
					</mark>
				) : (
					part
				)
			)}
		</>
	);
}
