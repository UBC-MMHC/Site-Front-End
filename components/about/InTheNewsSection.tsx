import { ArrowUpRight } from "lucide-react";
import { NEWS_COVERAGE } from "@/app/about/newsCoverage";
import { surfaceCard, surfaceCardHover, textHeading, textMuted, textSubtle } from "@/lib/theme";

const dateFormat = new Intl.DateTimeFormat("en-CA", {
	year: "numeric",
	month: "short",
	day: "numeric",
	timeZone: "UTC",
});

function formatAuthors(authors: string[]): string {
	return authors.length > 1
		? `${authors.slice(0, -1).join(", ")} and ${authors[authors.length - 1]}`
		: (authors[0] ?? "");
}

export default function InTheNewsSection() {
	if (NEWS_COVERAGE.length === 0) return null;

	return (
		<section id="in-the-news" aria-labelledby="in-the-news-heading" className="mt-24">
			<h2
				id="in-the-news-heading"
				className={`text-2xl font-semibold tracking-tight md:text-3xl ${textHeading}`}
			>
				In the News
			</h2>
			<p className={`mt-4 text-base leading-relaxed md:text-lg ${textMuted}`}>
				Student press coverage of the club.
			</p>

			<ul className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
				{NEWS_COVERAGE.map((article) => (
					<li key={article.url}>
						<article
							className={`flex h-full flex-col p-6 md:p-8 ${surfaceCard} ${surfaceCardHover}`}
						>
							<p className={`text-xs font-semibold tracking-widest uppercase ${textSubtle}`}>
								{article.publication} &middot;{" "}
								<time dateTime={article.date}>
									{dateFormat.format(new Date(`${article.date}T00:00:00Z`))}
								</time>
							</p>
							<h3 className={`mt-3 text-lg font-semibold tracking-tight md:text-xl ${textHeading}`}>
								{article.title}
							</h3>
							<p className={`mt-1 text-sm ${textSubtle}`}>By {formatAuthors(article.authors)}</p>
							<p className={`mt-4 flex-1 text-sm leading-relaxed md:text-base ${textMuted}`}>
								{article.summary}
							</p>
							<a
								href={article.url}
								target="_blank"
								rel="noopener noreferrer"
								className="text-theme-accent hover:text-theme-accent-hover mt-6 inline-flex items-center gap-1.5 self-start text-sm font-semibold underline-offset-4 hover:underline"
							>
								Read on {article.publication}
								<span className="sr-only">: {article.title} (opens in a new tab)</span>
								<ArrowUpRight className="h-4 w-4" aria-hidden />
							</a>
						</article>
					</li>
				))}
			</ul>
		</section>
	);
}
