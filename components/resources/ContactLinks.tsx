import { MessageSquareText, Phone } from "lucide-react";
import type { ResourceContact } from "@/app/resources/resourcesData";

const base =
	"inline-flex min-h-11 max-w-full items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-theme-focus";

const solid = `${base} bg-pill text-pill-fg hover:bg-theme-accent-hover dark:hover:bg-slate-200`;
const outline = `${base} border border-border bg-surface text-page-fg hover:border-theme-accent-muted hover:bg-surface-elevated`;

/** tel:/sms: buttons. `emphasis` makes call buttons solid (used in the crisis box). */
export default function ContactLinks({
	contacts,
	emphasis = false,
}: {
	contacts: ResourceContact[];
	emphasis?: boolean;
}) {
	return (
		<ul className="flex flex-wrap gap-2">
			{contacts.map((c) => {
				const isText = c.kind === "text";
				const href = `${isText ? "sms" : "tel"}:${c.value}`;
				const Icon = isText ? MessageSquareText : Phone;
				return (
					<li key={`${c.kind}-${c.value}-${c.note ?? ""}`} className="max-w-full">
						<a href={href} className={emphasis && !isText ? solid : outline}>
							<Icon className="h-4 w-4 shrink-0" aria-hidden />
							<span>
								{isText ? "Text" : "Call"} {c.label}
								{c.note && <span className="font-normal opacity-75"> · {c.note}</span>}
							</span>
						</a>
					</li>
				);
			})}
		</ul>
	);
}
