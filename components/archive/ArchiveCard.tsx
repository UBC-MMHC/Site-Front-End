"use client";

import { useId, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, ChevronDown, Copy, Lightbulb } from "lucide-react";
import type { ArchiveEntry, ArchiveTheme } from "@/app/events/archive/archiveData";
import { surfaceCard, textHeading, textMuted, textSubtle } from "@/lib/theme";
import {
	formatSessionDate,
	normalizePrompt,
	promptMatches,
	queryTerms,
	type NormalizedPrompt,
} from "./archiveUtils";
import { Highlight, TypeBadge, focusRing } from "./ArchiveUi";

const PREVIEW_COUNT = 2;

interface ArchiveCardProps {
	entry: ArchiveEntry;
	query: string;
	activeThemes: ArchiveTheme[];
	onToggleTheme: (theme: ArchiveTheme) => void;
	onCopy: (prompt: NormalizedPrompt) => Promise<boolean>;
}

export default function ArchiveCard({
	entry,
	query,
	activeThemes,
	onToggleTheme,
	onCopy,
}: ArchiveCardProps) {
	const panelId = useId();
	const terms = queryTerms(query);
	const prompts = entry.prompts.map(normalizePrompt);
	const hiddenPrompts = prompts.slice(PREVIEW_COUNT);
	const hiddenMatches = hiddenPrompts.filter((p) => promptMatches(p, terms)).length;

	// null = follow the search (auto-open when a hidden prompt matches); boolean = user's choice.
	const [userExpanded, setUserExpanded] = useState<boolean | null>(null);
	const [prevQuery, setPrevQuery] = useState(query);
	if (prevQuery !== query) {
		setPrevQuery(query);
		setUserExpanded(null);
	}
	const expanded = userExpanded ?? hiddenMatches > 0;

	const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
	const handleCopy = async (prompt: NormalizedPrompt, index: number) => {
		const ok = await onCopy(prompt);
		if (!ok) return;
		setCopiedIndex(index);
		window.setTimeout(
			() => setCopiedIndex((current) => (current === index ? null : current)),
			1800
		);
	};

	const hasExtras = Boolean(
		entry.quote || entry.keyIdeas?.length || entry.resources?.length || entry.sourceNote
	);
	const canExpand = hiddenPrompts.length > 0 || hasExtras;
	const visiblePrompts = expanded ? prompts : prompts.slice(0, PREVIEW_COUNT);
	const showIdeasInline = prompts.length === 0 && entry.keyIdeas?.length;

	let toggleLabel = "Show details";
	if (expanded) toggleLabel = "Show less";
	else if (hiddenPrompts.length > 0)
		toggleLabel = `Show all ${prompts.length} prompts${
			hiddenMatches > 0 ? ` (${hiddenMatches} more match${hiddenMatches === 1 ? "" : "es"})` : ""
		}`;

	return (
		<article
			id={entry.slug}
			aria-labelledby={`${panelId}-title`}
			className={`scroll-mt-28 overflow-hidden ${surfaceCard}`}
		>
			<div
				id={`${panelId}-content`}
				className="p-4 sm:p-7 xl:grid xl:grid-cols-[minmax(0,19rem)_minmax(0,1fr)] xl:grid-rows-[auto_1fr] xl:gap-x-10"
			>
				<div className="xl:col-start-1 xl:row-start-1">
					<div className="flex flex-wrap items-center gap-x-3 gap-y-2">
						<TypeBadge type={entry.type} />
						<p className={`text-xs font-medium tracking-wide uppercase ${textSubtle}`}>
							{entry.date ? (
								<time dateTime={entry.date}>{formatSessionDate(entry)}</time>
							) : (
								formatSessionDate(entry)
							)}
							{entry.dateApprox && <span className="normal-case"> (approx.)</span>}
						</p>
						{entry.collaborator && (
							<span className={`text-xs ${textMuted}`}>
								· With <span className="text-page-fg font-medium">{entry.collaborator}</span>
							</span>
						)}
					</div>

					<h3
						id={`${panelId}-title`}
						className={`mt-3 text-xl leading-snug font-semibold tracking-tight sm:text-2xl ${textHeading}`}
					>
						<Highlight text={entry.title} terms={terms} />
					</h3>

					<p className={`mt-2 text-[15px] leading-relaxed ${textMuted}`}>
						<Highlight text={entry.summary} terms={terms} />
					</p>

					<ul className="mt-4 flex flex-wrap gap-2" aria-label="Themes">
						{entry.themes.map((theme) => {
							const active = activeThemes.includes(theme);
							return (
								<li key={theme}>
									<button
										type="button"
										onClick={() => onToggleTheme(theme)}
										aria-pressed={active}
										title={active ? `Remove the ${theme} filter` : `Show only ${theme} sessions`}
										className={`rounded-full border px-2.5 py-0.5 text-xs transition-colors ${focusRing} ${
											active
												? "border-theme-accent bg-theme-accent text-page"
												: "border-border bg-surface-elevated text-fg-muted hover:border-theme-accent-muted hover:text-page-fg"
										}`}
									>
										<span className="sr-only">Filter by theme: </span>
										{theme}
									</button>
								</li>
							);
						})}
					</ul>

					{entry.graphic && (
						<a
							href={entry.graphic.instagramUrl}
							target="_blank"
							rel="noopener noreferrer"
							className={`border-border mt-5 block max-w-[16rem] overflow-hidden rounded-xl border transition-opacity hover:opacity-90 ${focusRing}`}
						>
							<Image
								src={entry.graphic.src}
								width={entry.graphic.width}
								height={entry.graphic.height}
								alt={`Instagram graphic for ${entry.title}`}
								sizes="16rem"
								className="h-auto w-full"
							/>
							<span className="sr-only"> (opens the Instagram post)</span>
						</a>
					)}
				</div>

				<div className="xl:col-start-2 xl:row-span-2 xl:row-start-1">
					{showIdeasInline ? (
						<KeyIdeas
							ideas={entry.keyIdeas ?? []}
							terms={terms}
							title="What we covered"
							className="mt-6 xl:mt-0"
						/>
					) : null}
					{visiblePrompts.length > 0 && (
						<div className="mt-6 xl:mt-0">
							<h4 className={`text-xs font-semibold tracking-[0.14em] uppercase ${textSubtle}`}>
								{prompts.length === 1 ? "Prompt" : `Prompts · ${prompts.length}`}
							</h4>
							<ol className="mt-2">
								{visiblePrompts.map((prompt, i) => (
									<PromptItem
										key={i}
										index={i}
										prompt={prompt}
										previousGroup={i > 0 ? visiblePrompts[i - 1].group : undefined}
										terms={terms}
										copied={copiedIndex === i}
										onCopy={() => handleCopy(prompt, i)}
									/>
								))}
							</ol>
						</div>
					)}
				</div>

				{expanded && (
					<div className="mt-6 space-y-6 xl:col-start-1 xl:row-start-2">
						{entry.quote && (
							<figure className="border-theme-accent-muted/50 border-l-2 pl-4">
								<blockquote
									className={`display-accent text-lg leading-snug sm:text-xl ${textHeading}`}
								>
									“{entry.quote.text}”
								</blockquote>
								<figcaption className={`mt-2 text-sm ${textMuted}`}>
									— {entry.quote.attribution}
								</figcaption>
							</figure>
						)}

						{!showIdeasInline && entry.keyIdeas?.length ? (
							<KeyIdeas ideas={entry.keyIdeas} terms={terms} title="Framing & key ideas" />
						) : null}

						{entry.resources?.length ? (
							<div>
								<h4 className={`text-xs font-semibold tracking-[0.14em] uppercase ${textSubtle}`}>
									Go further
								</h4>
								<ul className="mt-3 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
									{entry.resources.map((resource) => {
										const internal = resource.href.startsWith("/");
										return (
											<li key={resource.href}>
												<Link
													href={resource.href}
													{...(internal ? {} : { target: "_blank", rel: "noopener noreferrer" })}
													className={`border-border bg-surface-elevated text-page-fg hover:border-theme-accent-muted inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm transition-colors ${focusRing}`}
												>
													{resource.label}
													{resource.note && (
														<span className={`hidden text-xs sm:inline ${textSubtle}`}>
															{resource.note}
														</span>
													)}
													<ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden />
													{!internal && <span className="sr-only">(opens in a new tab)</span>}
												</Link>
											</li>
										);
									})}
								</ul>
							</div>
						) : null}

						{entry.sourceNote && <p className={`text-xs ${textSubtle}`}>{entry.sourceNote}</p>}
					</div>
				)}
			</div>

			{canExpand && (
				<button
					type="button"
					onClick={() => setUserExpanded(!expanded)}
					aria-expanded={expanded}
					aria-controls={`${panelId}-content`}
					className={`border-border text-page-fg hover:bg-surface-elevated focus-visible:ring-theme-focus flex w-full items-center justify-center gap-2 border-t px-5 py-3.5 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none focus-visible:ring-inset`}
				>
					{toggleLabel}
					<ChevronDown
						className={`h-4 w-4 transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
						aria-hidden
					/>
					<span className="sr-only"> for {entry.title}</span>
				</button>
			)}
		</article>
	);
}

function KeyIdeas({
	ideas,
	terms,
	title,
	className = "",
}: {
	ideas: string[];
	terms: string[];
	title: string;
	className?: string;
}) {
	return (
		<div
			className={`bg-surface-alt/70 dark:bg-surface-elevated/60 rounded-xl p-4 sm:p-5 ${className}`}
		>
			<h4
				className={`flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase ${textSubtle}`}
			>
				<Lightbulb className="text-theme-accent-muted h-3.5 w-3.5" aria-hidden />
				{title}
			</h4>
			<ul className="mt-3 list-disc space-y-2 pl-5">
				{ideas.map((idea) => (
					<li key={idea} className={`text-sm leading-relaxed ${textMuted}`}>
						<Highlight text={idea} terms={terms} />
					</li>
				))}
			</ul>
		</div>
	);
}

function PromptItem({
	prompt,
	index,
	previousGroup,
	terms,
	copied,
	onCopy,
}: {
	prompt: NormalizedPrompt;
	index: number;
	previousGroup?: string;
	terms: string[];
	copied: boolean;
	onCopy: () => void;
}) {
	const showGroup = prompt.group && prompt.group !== previousGroup;
	return (
		<li className="border-border/70 border-t first:border-t-0">
			{showGroup && (
				<p className="text-theme-accent pt-4 text-[11px] font-semibold tracking-[0.16em] uppercase">
					{prompt.group}
				</p>
			)}
			<div className="relative py-3.5 sm:flex sm:gap-4 sm:pr-12">
				<div className="min-w-0 flex-1">
					<button
						type="button"
						onClick={onCopy}
						className={`border-border text-fg-muted hover:border-theme-accent-muted hover:text-page-fg float-right mb-1 ml-3 flex h-8 w-8 items-center justify-center rounded-full border transition-colors sm:absolute sm:top-3 sm:right-0 sm:float-none sm:m-0 sm:h-9 sm:w-9 ${focusRing}`}
					>
						{copied ? (
							<Check className="h-4 w-4 text-[#4f7d5b] dark:text-[#8fc19a]" aria-hidden />
						) : (
							<Copy className="h-4 w-4" aria-hidden />
						)}
						<span className="sr-only">{copied ? "Copied" : `Copy prompt ${index + 1}`}</span>
					</button>
					{prompt.context && (
						<p
							className={`border-theme-line mb-2 border-l-2 pl-3 text-sm leading-relaxed italic ${textMuted}`}
						>
							<Highlight text={prompt.context} terms={terms} />
						</p>
					)}
					<p className={`text-[15px] leading-relaxed ${textHeading}`}>
						<Highlight text={prompt.text} terms={terms} />
					</p>
					{prompt.followUp && (
						<p className={`mt-2 text-sm leading-relaxed ${textMuted}`}>
							<span className="text-theme-accent-muted mr-1.5 text-[11px] font-semibold tracking-wide uppercase">
								Follow-up
							</span>
							<Highlight text={prompt.followUp} terms={terms} />
						</p>
					)}
				</div>
			</div>
		</li>
	);
}
