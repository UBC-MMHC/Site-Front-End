import Link from "next/link";
import { CalendarDays, LayoutList } from "lucide-react";
import { cn } from "@/lib/utils";

export type EventsView = "list" | "month";

export function parseEventsView(value: unknown): EventsView {
	return value === "month" ? "month" : "list";
}

const VIEWS = [
	{ view: "list", label: "List", href: "/events?view=list", Icon: LayoutList },
	{ view: "month", label: "Month", href: "/events?view=month", Icon: CalendarDays },
] as const;

/** List / Month switch for /events. Each view has its own URL so it can be linked to. */
export default function EventsViewToggle({ active }: { active: EventsView }) {
	return (
		<nav aria-label="Event views" className="mb-8">
			<ul className="border-border bg-surface inline-flex gap-1 rounded-full border p-1">
				{VIEWS.map(({ view, label, href, Icon }) => {
					const isActive = view === active;
					return (
						<li key={view}>
							<Link
								href={href}
								scroll={false}
								aria-current={isActive ? "page" : undefined}
								className={cn(
									"focus-visible:ring-theme-focus focus-visible:ring-offset-page inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-wide uppercase transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none",
									isActive
										? "bg-pill text-pill-fg"
										: "text-fg-muted hover:bg-surface-elevated hover:text-page-fg"
								)}
							>
								<Icon className="h-4 w-4" aria-hidden />
								{label}
								<span className="sr-only"> view</span>
							</Link>
						</li>
					);
				})}
			</ul>
		</nav>
	);
}
