import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import type { ReactNode } from "react";

const linkClass =
	"text-theme-accent hover:text-theme-accent-hover inline-flex items-center gap-1.5 rounded-sm text-sm font-semibold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-theme-focus";

/** Internal paths use next/link; external links open in a new tab. */
export default function ResourceLink({
	href,
	children,
	className = "",
}: {
	href: string;
	children: ReactNode;
	className?: string;
}) {
	if (href.startsWith("/") || href.startsWith("#")) {
		return (
			<Link href={href} className={`${linkClass} ${className}`}>
				{children}
				<ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
			</Link>
		);
	}
	return (
		<a
			href={href}
			target="_blank"
			rel="noopener noreferrer"
			className={`${linkClass} ${className}`}
		>
			{children}
			<ExternalLink className="h-4 w-4 shrink-0" aria-hidden />
			<span className="sr-only">(opens in a new tab)</span>
		</a>
	);
}
