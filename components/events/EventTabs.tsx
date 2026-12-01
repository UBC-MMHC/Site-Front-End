"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export type EventTab = "upcoming" | "past" | "archive";

const TABS: { id: EventTab; label: string; shortLabel: string; href: string }[] = [
	{ id: "upcoming", label: "Upcoming", shortLabel: "Upcoming", href: "/events" },
	{ id: "past", label: "Past events", shortLabel: "Past", href: "/events/past" },
	{
		id: "archive",
		label: "Discussions & Journaling",
		shortLabel: "Discussions",
		href: "/events/archive",
	},
];

function tabForPath(pathname: string | null): EventTab | undefined {
	if (!pathname) return undefined;
	if (pathname.startsWith("/events/past")) return "past";
	if (pathname.startsWith("/events/archive")) return "archive";
	if (pathname === "/events" || pathname === "/events/") return "upcoming";
	return undefined;
}

/**
 * Upcoming / Past / Discussions & Journaling switch shown at the top of the events pages.
 * Pass `active` to force a tab; otherwise it is derived from the current pathname.
 */
export default function EventTabs({ active }: { active?: EventTab }) {
	const pathname = usePathname();
	const current = active ?? tabForPath(pathname);

	return (
		<nav aria-label="Event sections" className="mb-10">
			<ul className="border-border bg-surface grid w-full grid-cols-3 gap-1 rounded-full border p-1 sm:inline-flex sm:w-auto">
				{TABS.map((tab) => {
					const isActive = current === tab.id;
					return (
						<li key={tab.id} className="min-w-0">
							<Link
								href={tab.href}
								aria-current={isActive ? "page" : undefined}
								aria-label={tab.label}
								className={`focus-visible:ring-theme-focus focus-visible:ring-offset-page flex items-center justify-center rounded-full px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none sm:px-5 ${
									isActive
										? "bg-pill text-pill-fg"
										: "text-fg-muted hover:bg-surface-elevated hover:text-page-fg"
								}`}
							>
								<span className="sm:hidden">{tab.shortLabel}</span>
								<span className="hidden sm:inline">{tab.label}</span>
							</Link>
						</li>
					);
				})}
			</ul>
		</nav>
	);
}
