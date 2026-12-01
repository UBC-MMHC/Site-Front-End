"use client";

import * as React from "react";
import Link from "next/link";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import { GOOGLE_CALENDAR_URL, INSTAGRAM_URL } from "@/app/constants";
import type { MonthCalendarEvent } from "@/lib/calendarMonth";
import {
	dashedEmpty,
	pillOutline,
	surfaceCard,
	textHeading,
	textMuted,
	textSubtle,
} from "@/lib/theme";
import { cn } from "@/lib/utils";
import CalendarEventItem, { focusRing } from "./CalendarEventItem";
import {
	daysInMonth,
	formatCalendarDay,
	formatChipTime,
	formatMonthLabel,
	formatMonthName,
	formatShortTime,
	weekdayOf,
} from "./calendarFormat";

const WEEKDAYS = [
	["Sunday", "Sun", "S"],
	["Monday", "Mon", "M"],
	["Tuesday", "Tue", "T"],
	["Wednesday", "Wed", "W"],
	["Thursday", "Thu", "T"],
	["Friday", "Fri", "F"],
	["Saturday", "Sat", "S"],
] as const;

/** Chips shown in a desktop day cell; the rest collapse into "+N more". */
const MAX_CHIPS = 2;

type MonthLink = { href: string; label: string } | null;

type MonthCalendarProps = Readonly<{
	year: number;
	/** 1-12 */
	month: number;
	events: MonthCalendarEvent[];
	prev: MonthLink;
	next: MonthLink;
	/** Link back to the current month, when another month is shown. */
	today: MonthLink;
	loadError?: boolean;
}>;

/* Event placement and "today" depend on the viewer's time zone, so they're only computed in the
   browser (the server snapshot is null and the grid renders empty until hydration). */
const subscribeNoop = () => () => {};
let clientNow: number | null = null;
const getClientNow = () => (clientNow ??= Date.now());
const getServerNow = () => null;

const navButton = cn(
	"border-border bg-surface text-page-fg hover:bg-surface-elevated inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors",
	focusRing
);

export default function MonthCalendar({
	year,
	month,
	events,
	prev,
	next,
	today,
	loadError = false,
}: MonthCalendarProps) {
	const baseId = React.useId();
	const headingId = `${baseId}-heading`;
	const agendaHeadingId = `${baseId}-agenda`;

	const nowMs = React.useSyncExternalStore(subscribeNoop, getClientNow, getServerNow);
	const isClient = nowMs !== null;

	const totalDays = daysInMonth(year, month);
	const leadingBlanks = weekdayOf(year, month, 1);
	const monthName = formatMonthName(year, month);
	const monthLabel = formatMonthLabel(year, month);

	const now = nowMs === null ? null : new Date(nowMs);
	const todayDay =
		now && now.getFullYear() === year && now.getMonth() + 1 === month ? now.getDate() : null;
	const startOfToday = now
		? new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
		: null;

	// Events in this month, keyed by local day of the month.
	const { monthEvents, eventsByDay } = React.useMemo(() => {
		const byDay = new Map<number, MonthCalendarEvent[]>();
		const inMonth: MonthCalendarEvent[] = [];
		if (!isClient) return { monthEvents: inMonth, eventsByDay: byDay };
		for (const ev of events) {
			const start = new Date(ev.startMs);
			if (start.getFullYear() !== year || start.getMonth() + 1 !== month) continue;
			inMonth.push(ev);
			const day = start.getDate();
			const list = byDay.get(day);
			if (list) list.push(ev);
			else byDay.set(day, [ev]);
		}
		return { monthEvents: inMonth, eventsByDay: byDay };
	}, [events, year, month, isClient]);

	const triggerIds = React.useMemo(() => {
		const map = new Map<string, string>();
		monthEvents.forEach((ev, i) => map.set(ev.id, `${baseId}-event-${i}`));
		return map;
	}, [monthEvents, baseId]);

	const [selectedDay, setSelectedDay] = React.useState<number | null>(null);
	const [expandedIds, setExpandedIds] = React.useState<ReadonlySet<string>>(() => new Set());
	const [focusDay, setFocusDay] = React.useState<number | null>(null);
	const [announcement, setAnnouncement] = React.useState("");

	const dayRefs = React.useRef<(HTMLButtonElement | null)[]>([]);
	const pendingFocusId = React.useRef<string | null>(null);

	// The single tab stop inside the grid (roving tabindex).
	const rovingDay = focusDay ?? todayDay ?? 1;

	React.useEffect(() => {
		const id = pendingFocusId.current;
		if (!id) return;
		pendingFocusId.current = null;
		const el = document.getElementById(id);
		if (!el) return;
		el.focus({ preventScroll: true });
		el.scrollIntoView({ block: "nearest", behavior: "smooth" });
	});

	const isPastEvent = (ev: MonthCalendarEvent) => nowMs !== null && ev.endMs < nowMs;

	function describeDay(day: number) {
		const label = formatCalendarDay(year, month, day);
		const dayEvents = eventsByDay.get(day) ?? [];
		if (!isClient) return label;
		if (!dayEvents.length) return `${label}, no events`;
		const titles = dayEvents.map((ev) => `${formatShortTime(ev.startMs)} ${ev.title}`).join("; ");
		return `${label}, ${dayEvents.length} event${dayEvents.length === 1 ? "" : "s"}: ${titles}`;
	}

	function selectDay(day: number, { toggle = true }: { toggle?: boolean } = {}) {
		setFocusDay(day);
		if (toggle && selectedDay === day) {
			setSelectedDay(null);
			setAnnouncement(`Showing all ${monthEvents.length} events in ${monthLabel}.`);
			return;
		}
		const dayEvents = eventsByDay.get(day) ?? [];
		setSelectedDay(day);
		if (dayEvents.length === 1) setExpandedIds(new Set([dayEvents[0].id]));
		const label = formatCalendarDay(year, month, day, false);
		setAnnouncement(
			dayEvents.length
				? `Showing ${dayEvents.length} event${dayEvents.length === 1 ? "" : "s"} on ${label}.`
				: `No events on ${label}.`
		);
	}

	function openEvent(ev: MonthCalendarEvent, day: number) {
		setFocusDay(day);
		setSelectedDay(day);
		setExpandedIds((prevIds) => new Set(prevIds).add(ev.id));
		pendingFocusId.current = triggerIds.get(ev.id) ?? null;
	}

	function toggleEvent(id: string) {
		setExpandedIds((prevIds) => {
			const nextIds = new Set(prevIds);
			if (nextIds.has(id)) nextIds.delete(id);
			else nextIds.add(id);
			return nextIds;
		});
	}

	function showWholeMonth() {
		setSelectedDay(null);
		setAnnouncement(`Showing all ${monthEvents.length} events in ${monthLabel}.`);
	}

	function onGridKeyDown(e: React.KeyboardEvent<HTMLTableElement>) {
		const current = rovingDay;
		const weekday = weekdayOf(year, month, current);
		let target: number | null = null;
		switch (e.key) {
			case "ArrowLeft":
				target = current - 1;
				break;
			case "ArrowRight":
				target = current + 1;
				break;
			case "ArrowUp":
				target = current - 7;
				break;
			case "ArrowDown":
				target = current + 7;
				break;
			case "Home":
				target = current - weekday;
				break;
			case "End":
				target = current + (6 - weekday);
				break;
			default:
				return;
		}
		e.preventDefault();
		const clamped = Math.min(totalDays, Math.max(1, target));
		setFocusDay(clamped);
		dayRefs.current[clamped]?.focus();
	}

	// Build the weeks: leading blanks, the days of the month, trailing blanks.
	const cells: (number | null)[] = [
		...Array.from({ length: leadingBlanks }, () => null),
		...Array.from({ length: totalDays }, (_, i) => i + 1),
	];
	while (cells.length % 7 !== 0) cells.push(null);
	const weeks: (number | null)[][] = [];
	for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));

	const agendaEvents = selectedDay ? (eventsByDay.get(selectedDay) ?? []) : monthEvents;
	const upcomingCount = monthEvents.filter((ev) => !isPastEvent(ev)).length;

	return (
		<section aria-labelledby={headingId} className="space-y-6">
			{/* Toolbar: month navigation + subscribe */}
			<div className="flex flex-wrap items-center justify-between gap-4">
				<div className="flex items-center gap-2 sm:gap-3">
					<MonthNavLink link={prev} direction="prev" />
					<h2
						id={headingId}
						className={cn(
							"min-w-[10.5rem] text-center text-xl font-semibold sm:min-w-[12rem] md:text-2xl",
							textHeading
						)}
					>
						{monthLabel}
					</h2>
					<MonthNavLink link={next} direction="next" />
					{today && (
						<Link
							href={today.href}
							scroll={false}
							className={cn("ml-1 hidden sm:inline-flex", pillOutline, focusRing)}
						>
							Today
							<span className="sr-only"> ({today.label})</span>
						</Link>
					)}
				</div>
				<div className="flex flex-wrap items-center gap-2">
					{today && (
						<Link
							href={today.href}
							scroll={false}
							className={cn("sm:hidden", pillOutline, focusRing)}
						>
							Today
							<span className="sr-only"> ({today.label})</span>
						</Link>
					)}
					<a
						href={GOOGLE_CALENDAR_URL}
						target="_blank"
						rel="noopener noreferrer"
						className={cn("inline-flex items-center gap-2", pillOutline, focusRing)}
					>
						<CalendarDays className="h-4 w-4" aria-hidden />
						<span>
							Subscribe<span className="hidden sm:inline"> to our calendar</span>
						</span>
						<span className="sr-only"> (opens Google Calendar in a new tab)</span>
					</a>
				</div>
			</div>

			<div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
				{/* Month grid */}
				<div>
					<div className={cn("overflow-hidden", surfaceCard)}>
						<table
							role="grid"
							aria-labelledby={headingId}
							aria-describedby={`${baseId}-grid-help`}
							onKeyDown={onGridKeyDown}
							className="w-full table-fixed border-separate border-spacing-0"
						>
							<thead>
								<tr>
									{WEEKDAYS.map(([full, short, letter]) => (
										<th
											key={full}
											scope="col"
											className={cn(
												"border-border bg-surface-elevated border-b py-2 text-center text-xs font-semibold tracking-wide uppercase",
												textMuted
											)}
										>
											<span className="sr-only">{full}</span>
											<span aria-hidden="true">
												<span className="md:hidden">{letter}</span>
												<span className="hidden md:inline">{short}</span>
											</span>
										</th>
									))}
								</tr>
							</thead>
							<tbody>
								{weeks.map((week, w) => (
									<tr key={w}>
										{week.map((day, col) => {
											const cellBorders = cn(
												"border-border relative h-14 p-0 align-top md:h-36",
												col > 0 && "border-l",
												w > 0 && "border-t"
											);
											if (day === null) {
												return (
													<td
														key={`blank-${col}`}
														role="gridcell"
														className={cn(cellBorders, "bg-surface-alt/40 dark:bg-black/10")}
													/>
												);
											}
											const dayEvents = eventsByDay.get(day) ?? [];
											const isToday = day === todayDay;
											const isSelected = day === selectedDay;
											const isPastDay =
												startOfToday !== null &&
												new Date(year, month - 1, day).getTime() < startOfToday;
											const visible = dayEvents.slice(0, MAX_CHIPS);
											const overflow = dayEvents.length - visible.length;

											return (
												<td
													key={day}
													role="gridcell"
													aria-selected={isSelected}
													className={cellBorders}
												>
													<button
														ref={(el) => {
															dayRefs.current[day] = el;
														}}
														type="button"
														tabIndex={day === rovingDay ? 0 : -1}
														aria-label={describeDay(day)}
														aria-current={isToday ? "date" : undefined}
														onClick={() => selectDay(day)}
														onFocus={() => setFocusDay(day)}
														className={cn(
															"focus-visible:ring-theme-focus absolute inset-0 h-full w-full cursor-pointer transition-colors focus-visible:ring-2 focus-visible:outline-none focus-visible:ring-inset",
															isSelected
																? "bg-surface-elevated ring-theme-accent-muted ring-2 ring-inset"
																: "hover:bg-surface-elevated/70"
														)}
													/>
													<div
														aria-hidden="true"
														className="pointer-events-none relative flex h-full flex-col items-center gap-1 p-1 md:items-stretch md:p-1.5"
													>
														<span
															className={cn(
																"flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm",
																isToday
																	? "bg-pill text-pill-fg font-semibold"
																	: isPastDay
																		? "text-fg-muted"
																		: "text-page-fg font-medium"
															)}
														>
															{day}
														</span>

														{dayEvents.length > 0 && (
															<span className="flex items-center gap-0.5 md:hidden">
																{dayEvents.slice(0, 3).map((ev) => (
																	<span
																		key={ev.id}
																		className={cn(
																			"h-1.5 w-1.5 rounded-full",
																			isPastEvent(ev) ? "bg-theme-line" : "bg-theme-accent"
																		)}
																	/>
																))}
																{dayEvents.length > 3 && (
																	<span className="text-fg-muted text-[0.625rem] leading-none">
																		+
																	</span>
																)}
															</span>
														)}

														{dayEvents.length > 0 && (
															<ul className="hidden min-w-0 flex-col gap-1 md:flex">
																{visible.map((ev) => (
																	<li key={ev.id} className="min-w-0">
																		<button
																			type="button"
																			tabIndex={-1}
																			onClick={() => openEvent(ev, day)}
																			title={`${formatChipTime(ev.startMs)} ${ev.title}`}
																			className={cn(
																				"pointer-events-auto block w-full rounded-md px-1.5 py-1 text-left text-xs leading-tight transition-colors",
																				isPastEvent(ev)
																					? "bg-surface-elevated/60 text-fg-muted hover:bg-surface-elevated"
																					: "bg-surface-elevated text-page-fg hover:bg-surface-alt dark:hover:bg-surface-alt"
																			)}
																		>
																			<span className="block truncate font-medium">{ev.title}</span>
																			<span className="text-fg-muted flex items-center gap-1 text-[0.6875rem] tabular-nums">
																				<span
																					className={cn(
																						"h-1.5 w-1.5 shrink-0 rounded-full",
																						isPastEvent(ev) ? "bg-theme-line" : "bg-theme-accent"
																					)}
																				/>
																				{formatChipTime(ev.startMs)}
																			</span>
																		</button>
																	</li>
																))}
																{overflow > 0 && (
																	<li>
																		<button
																			type="button"
																			tabIndex={-1}
																			onClick={() => selectDay(day, { toggle: false })}
																			className="text-theme-accent pointer-events-auto px-1.5 text-xs font-semibold hover:underline"
																		>
																			+{overflow} more
																		</button>
																	</li>
																)}
															</ul>
														)}
													</div>
												</td>
											);
										})}
									</tr>
								))}
							</tbody>
						</table>
					</div>
					<p id={`${baseId}-grid-help`} className={cn("mt-3 text-xs", textSubtle)}>
						Use the arrow keys to move between days and Enter to show a day&apos;s events. Times are
						in your device&apos;s time zone.
					</p>
				</div>

				{/* Agenda: the whole month, or the selected day */}
				<aside
					aria-labelledby={agendaHeadingId}
					className={cn(
						"p-4 sm:p-5 lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto",
						surfaceCard
					)}
				>
					<div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
						<h3 id={agendaHeadingId} className={cn("text-lg font-semibold", textHeading)}>
							{selectedDay
								? formatCalendarDay(year, month, selectedDay, false)
								: `${monthName} events`}
						</h3>
						{selectedDay ? (
							<button
								type="button"
								onClick={showWholeMonth}
								className={cn(
									"text-theme-accent rounded text-sm font-medium underline-offset-2 hover:underline",
									focusRing
								)}
							>
								Show all of {monthName}
							</button>
						) : (
							isClient &&
							!loadError &&
							monthEvents.length > 0 && (
								<span className={cn("text-sm", textSubtle)}>
									{monthEvents.length} event{monthEvents.length === 1 ? "" : "s"}
									{upcomingCount !== monthEvents.length && monthEvents.length > 0
										? ` · ${upcomingCount} upcoming`
										: ""}
								</span>
							)
						)}
					</div>

					<p aria-live="polite" className="sr-only">
						{announcement}
					</p>

					{loadError ? (
						<div className={cn(dashedEmpty, "px-4 py-10")}>
							<p className={cn("font-medium", textHeading)}>
								We couldn&apos;t load the calendar right now.
							</p>
							<p className={cn("mt-2 text-sm", textSubtle)}>Please try again in a minute.</p>
						</div>
					) : !isClient ? (
						<p className={cn("animate-subtle-pulse text-sm", textMuted)}>Loading events…</p>
					) : agendaEvents.length === 0 ? (
						<div className={cn(dashedEmpty, "px-4 py-10")}>
							<CalendarDays className="text-theme-accent-muted mx-auto mb-3 h-7 w-7" aria-hidden />
							<p className={cn("font-medium", textHeading)}>
								{selectedDay
									? "Nothing scheduled on this day."
									: `No events on the calendar for ${monthLabel} yet.`}
							</p>
							<p className={cn("mt-2 text-sm", textSubtle)}>
								New events are announced on{" "}
								<a
									href={INSTAGRAM_URL}
									target="_blank"
									rel="noopener noreferrer"
									className={cn("text-theme-accent underline underline-offset-2", focusRing)}
								>
									Instagram
									<span className="sr-only"> (opens in a new tab)</span>
								</a>
								.
							</p>
						</div>
					) : (
						<ol className="space-y-3">
							{agendaEvents.map((ev) => (
								<li key={ev.id}>
									<CalendarEventItem
										ev={ev}
										triggerId={triggerIds.get(ev.id) ?? `${baseId}-event`}
										expanded={expandedIds.has(ev.id)}
										isPast={isPastEvent(ev)}
										onToggle={() => toggleEvent(ev.id)}
									/>
								</li>
							))}
						</ol>
					)}
				</aside>
			</div>
		</section>
	);
}

function MonthNavLink({ link, direction }: { link: MonthLink; direction: "prev" | "next" }) {
	const Icon = direction === "prev" ? ChevronLeft : ChevronRight;
	const verb = direction === "prev" ? "Previous month" : "Next month";
	if (!link) {
		return (
			<span
				aria-hidden="true"
				className={cn(navButton, "pointer-events-none opacity-40")}
				title={`${verb} unavailable`}
			>
				<Icon className="h-5 w-5" />
			</span>
		);
	}
	return (
		<Link
			href={link.href}
			scroll={false}
			aria-label={`${verb}, ${link.label}`}
			className={navButton}
		>
			<Icon className="h-5 w-5" aria-hidden />
		</Link>
	);
}
