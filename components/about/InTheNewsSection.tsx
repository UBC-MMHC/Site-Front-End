import Image from "next/image";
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
						<a
							href={article.url}
							target="_blank"
							rel="noopener noreferrer"
							className={`group flex h-full flex-col overflow-hidden ${surfaceCard} ${surfaceCardHover}`}
						>
							<div className="relative aspect-[4/3] overflow-hidden">
								<Image
									src={article.image.src}
									alt={article.image.alt}
									fill
									sizes="(min-width: 768px) 50vw, 100vw"
									className="object-cover transition-transform duration-500 group-hover:scale-105"
								/>
								<div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
								<div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
									<p className="text-xs font-semibold tracking-widest text-zinc-200 uppercase">
										{article.publication} &middot;{" "}
										<time dateTime={article.date}>
											{dateFormat.format(new Date(`${article.date}T00:00:00Z`))}
										</time>
									</p>
									<h3 className="mt-2 text-xl font-semibold tracking-tight text-white md:text-2xl">
										{article.title}
									</h3>
								</div>
							</div>
							<div className="flex flex-1 flex-col p-6 md:p-8">
								<p className={`text-sm ${textSubtle}`}>By {formatAuthors(article.authors)}</p>
								<p className={`mt-3 flex-1 text-sm leading-relaxed md:text-base ${textMuted}`}>
									{article.summary}
								</p>
								<span className="text-theme-accent group-hover:text-theme-accent-hover mt-6 inline-flex items-center gap-1.5 text-sm font-semibold underline-offset-4 group-hover:underline">
									Read on {article.publication}
									<span className="sr-only"> (opens in a new tab)</span>
									<ArrowUpRight className="h-4 w-4" aria-hidden />
								</span>
							</div>
						</a>
					</li>
				))}
			</ul>
		</section>
	);
}
