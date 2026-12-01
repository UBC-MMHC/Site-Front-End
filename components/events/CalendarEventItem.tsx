"use client";

import type { ReactNode } from "react";
import { CalendarPlus, ChevronDown, Clock, Instagram, MapPin, Repeat, Video } from "lucide-react";
import type { MonthCalendarEvent } from "@/lib/calendarMonth";
import { googleCalendarEventUrl, googleMapsUrl, isWebUrl } from "@/lib/eventDescription";
import { pillOutline, pillPrimary, textHeading, textMuted, textSubtle } from "@/lib/theme";
import { cn } from "@/lib/utils";
import { formatLongDate, formatShortDate, formatTimeRange } from "./calendarFormat";

export const focusRing =
	"focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-theme-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page";

function NewTabHint() {
	return <span className="sr-only"> (opens in a new tab)</span>;
}

const URL_SPLIT = /(https?:\/\/[^\s<>"]+)/g;

/** Renders plain text with bare URLs turned into links. */
function LinkifiedText({ text }: { text: string }) {
	const parts = text.split(URL_SPLIT);
	return (
		<>
			{parts.map((part, i) => {
				if (i % 2 === 0) return part;
				const trailing = /[.,;:!?)\]]+$/.exec(part)?.[0] ?? "";
				const href = trailing ? part.slice(0, -trailing.length) : part;
				return (
					<span key={i}>
						<a
							href={href}
							target="_blank"
							rel="noopener noreferrer"
							className={cn("text-theme-accent break-all underline underline-offset-2", focusRing)}
						>
							{href}
							<NewTabHint />
						</a>
						{trailing}
					</span>
				);
			})}
		</>
	);
}

function DetailRow({
	icon,
	label,
	children,
}: {
	icon: ReactNode;
	label: string;
	children: ReactNode;
}) {
	return (
		<div className="flex gap-3">
			<dt className="text-theme-accent mt-0.5 shrink-0">
				{icon}
				<span className="sr-only">{label}</span>
			</dt>
			<dd className={cn("min-w-0 text-sm leading-relaxed", textMuted)}>{children}</dd>
		</div>
	);
}

type CalendarEventItemProps = Readonly<{
	ev: MonthCalendarEvent;
	triggerId: string;
	expanded: boolean;
	isPast: boolean;
	onToggle: () => void;
}>;

export default function CalendarEventItem({
	ev,
	triggerId,
	expanded,
	isPast,
	onToggle,
}: CalendarEventItemProps) {
	const panelId = `${triggerId}-details`;
	const start = new Date(ev.startMs);
	const timeRange = formatTimeRange(ev.startMs, ev.endMs);
	const locationIsUrl = isWebUrl(ev.location);
	const mapsUrl = googleMapsUrl(ev.location);

	return (
		<article
			className={cn(
				"border-border rounded-xl border transition-colors",
				expanded ? "bg-surface-elevated" : "bg-surface"
			)}
		>
			<h4>
				<button
					id={triggerId}
					type="button"
					aria-expanded={expanded}
					aria-controls={panelId}
					onClick={onToggle}
					className={cn(
						"hover:bg-surface-elevated flex w-full items-start gap-3 rounded-xl p-3 text-left",
						focusRing
					)}
				>
					<span
						aria-hidden="true"
						className={cn(
							"flex w-11 shrink-0 flex-col items-center rounded-lg border py-1 leading-none",
							isPast
								? "border-border text-fg-muted"
								: "border-theme-accent-muted/50 bg-surface text-page-fg"
						)}
					>
						<span className="text-[0.625rem] font-semibold tracking-wide uppercase">
							{start.toLocaleDateString("en-US", { month: "short" })}
						</span>
						<span className="mt-0.5 text-lg font-semibold">{start.getDate()}</span>
					</span>
					<span className="min-w-0 flex-1">
						<span className={cn("block leading-snug font-semibold", textHeading)}>{ev.title}</span>
						<span className={cn("mt-0.5 block text-sm", textMuted)}>
							<span className="sr-only">{formatLongDate(ev.startMs)}, </span>
							<span aria-hidden="true">{formatShortDate(ev.startMs)} · </span>
							{timeRange}
							{isPast && <span className={textSubtle}> · Past</span>}
						</span>
						{ev.instagramUrl && (
							<span
								className={cn(
									"border-border mt-1.5 inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[0.6875rem]",
									textSubtle
								)}
							>
								<Instagram className="h-3 w-3" aria-hidden />
								Instagram post
							</span>
						)}
					</span>
					<ChevronDown
						aria-hidden
						className={cn(
							"text-fg-muted mt-1 h-4 w-4 shrink-0 transition-transform",
							expanded && "rotate-180"
						)}
					/>
				</button>
			</h4>

			<div id={panelId} hidden={!expanded} className="space-y-4 px-3 pb-4">
				<dl className="space-y-2">
					<DetailRow icon={<Clock className="h-4 w-4" aria-hidden />} label="When">
						<span className="text-page-fg block">{formatLongDate(ev.startMs)}</span>
						{timeRange}
					</DetailRow>
					{ev.location && (
						<DetailRow
							icon={
								locationIsUrl ? (
									<Video className="h-4 w-4" aria-hidden />
								) : (
									<MapPin className="h-4 w-4" aria-hidden />
								)
							}
							label="Where"
						>
							{locationIsUrl ? (
								<a
									href={ev.location}
									target="_blank"
									rel="noopener noreferrer"
									className={cn(
										"text-theme-accent break-all underline underline-offset-2",
										focusRing
									)}
								>
									Join online
									<NewTabHint />
								</a>
							) : (
								<>
									<span className="text-page-fg block">{ev.location}</span>
									{mapsUrl && (
										<a
											href={mapsUrl}
											target="_blank"
											rel="noopener noreferrer"
											className={cn(
												"text-theme-accent text-sm font-medium underline underline-offset-2",
												focusRing
											)}
										>
											View in Google Maps
											<NewTabHint />
										</a>
									)}
								</>
							)}
						</DetailRow>
					)}
					{ev.recurrence && (
						<DetailRow icon={<Repeat className="h-4 w-4" aria-hidden />} label="Repeats">
							{ev.recurrence}
						</DetailRow>
					)}
				</dl>

				{ev.description && (
					<p className={cn("text-sm leading-relaxed whitespace-pre-line", textMuted)}>
						<LinkifiedText text={ev.description} />
					</p>
				)}

				{(ev.instagramUrl || !isPast) && (
					<div className="flex flex-wrap gap-2">
						{ev.instagramUrl && (
							<a
								href={ev.instagramUrl}
								target="_blank"
								rel="noopener noreferrer"
								className={cn("inline-flex items-center gap-2", pillPrimary, focusRing)}
							>
								<Instagram className="h-4 w-4" aria-hidden />
								View on Instagram
								<NewTabHint />
							</a>
						)}
						{!isPast && (
							<a
								href={googleCalendarEventUrl(ev)}
								target="_blank"
								rel="noopener noreferrer"
								className={cn("inline-flex items-center gap-2", pillOutline, focusRing)}
							>
								<CalendarPlus className="h-4 w-4" aria-hidden />
								Add to Google Calendar
								<NewTabHint />
							</a>
						)}
					</div>
				)}
			</div>
		</article>
	);
}
