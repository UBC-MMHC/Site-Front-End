import { Clock, MapPin, UserCheck } from "lucide-react";
import type { FinderResource, Resource } from "@/app/resources/resourcesData";
import { surfaceCard, textHeading, textMuted } from "@/lib/theme";
import ContactLinks from "./ContactLinks";
import ResourceLink from "./ResourceLink";

function hostOf(url: string) {
	if (url.startsWith("/")) return null;
	try {
		return new URL(url).hostname.replace(/^www\d?\./, "");
	} catch {
		return null;
	}
}

export default function ResourceCard({
	resource,
	className = "",
}: {
	resource: Resource | FinderResource;
	className?: string;
}) {
	const { name, description, eligibility, hours, location, contacts, url, linkLabel, source } =
		resource;
	const finder = "finder" in resource ? resource.finder : undefined;
	const organization = finder?.organization;
	const isFree = finder?.free === true;
	const siteHost = hostOf(url);
	const sourceHost = hostOf(source);
	const showSource = sourceHost && siteHost && sourceHost !== siteHost;
	const isInternal = url.startsWith("/");

	return (
		<article className={`${surfaceCard} flex min-w-0 flex-col p-6 ${className}`}>
			{organization && (
				<p className={`text-xs font-medium tracking-wide uppercase ${textMuted}`}>{organization}</p>
			)}
			<h3
				className={`text-lg leading-snug font-semibold ${textHeading} ${organization ? "mt-1" : ""}`}
			>
				{name}
			</h3>
			{(eligibility || isFree) && (
				<p className="text-theme-accent mt-2 flex flex-wrap items-start gap-x-3 gap-y-1 text-xs font-medium">
					{eligibility && (
						<span className="flex items-start gap-1.5">
							<UserCheck className="mt-px h-3.5 w-3.5 shrink-0" aria-hidden />
							<span>
								<span className="sr-only">Who it&apos;s for: </span>
								{eligibility}
							</span>
						</span>
					)}
					{isFree && (
						<span className="border-theme-accent-muted/40 bg-theme-accent/5 inline-flex items-center rounded-full border px-2 py-0.5">
							Free
						</span>
					)}
				</p>
			)}
			<p className={`mt-3 text-sm leading-relaxed ${textMuted}`}>{description}</p>

			{(hours || location) && (
				<dl className="text-page-fg mt-4 space-y-2 text-sm">
					{hours && (
						<div className="flex items-start gap-2">
							<dt>
								<Clock className="text-fg-muted mt-0.5 h-4 w-4 shrink-0" aria-hidden />
								<span className="sr-only">Hours</span>
							</dt>
							<dd>{hours}</dd>
						</div>
					)}
					{location && (
						<div className="flex items-start gap-2">
							<dt>
								<MapPin className="text-fg-muted mt-0.5 h-4 w-4 shrink-0" aria-hidden />
								<span className="sr-only">Location</span>
							</dt>
							<dd>{location}</dd>
						</div>
					)}
				</dl>
			)}

			{contacts && contacts.length > 0 && (
				<div className="mt-5">
					<ContactLinks contacts={contacts} />
				</div>
			)}

			<div className="mt-auto pt-5">
				<ResourceLink href={url}>
					{linkLabel ?? (isInternal ? "Learn more" : "Official website")}
					<span className="sr-only">: {name}</span>
				</ResourceLink>
				{showSource && (
					<p className={`mt-2 text-xs ${textMuted}`}>
						Details checked on{" "}
						<a
							href={source}
							target="_blank"
							rel="noopener noreferrer"
							className="hover:text-page-fg underline underline-offset-2"
						>
							{sourceHost}
							<span className="sr-only"> (opens in a new tab)</span>
						</a>
					</p>
				)}
			</div>
		</article>
	);
}
