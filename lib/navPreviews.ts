import { NEWS_COVERAGE } from "@/app/about/newsCoverage";
import { BLOG_POSTS } from "@/app/blog/blogData";
import { ARCHIVE_ENTRIES } from "@/app/events/archive/archiveData";
import { sortByProfile, TEAM_GROUPS, type TeamMember } from "@/app/team/teamData";
import { formatEventDates } from "@/lib/pastEvents";
import { pastEvents } from "@/lib/pastEventsData";

/** A card in a nav hover preview. */
export interface NavPreviewItem {
	href: string;
	title: string;
	meta?: string;
	image?: string;
	external?: boolean;
}

export interface NavPreview {
	heading: string;
	items: NavPreviewItem[];
	/** Text-only links (no image) shown under the cards. */
	links?: NavPreviewItem[];
	more: { href: string; label: string };
}

/** Small, serialisable previews for the navbar, built on the server so the big data files stay out of the client bundle. */
export function getNavPreviews(): Record<string, NavPreview> {
	const archive = [...ARCHIVE_ENTRIES]
		.filter((e) => e.date)
		.sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""))
		.slice(0, 3);

	const posts = [...BLOG_POSTS].sort((a, b) => b.date.getTime() - a.date.getTime()).slice(0, 3);

	// Who appears in the Team preview, in order.
	const previewNames = ["Tanraj Sekhon", "Daniel Agapov", "Michael Moncrieffe"];
	const allMembers = TEAM_GROUPS.flatMap((g) => sortByProfile(g.members));
	const members = previewNames
		.map((name) => allMembers.find((m) => m.name === name))
		.filter((m): m is TeamMember => Boolean(m?.photo));

	return {
		"/events": {
			heading: "Recent events",
			items: pastEvents
				.filter((e) => e.photos.length > 0)
				.slice(0, 3)
				.map((e) => ({
					href: `/events/past/${e.id}`,
					title: e.title,
					meta: formatEventDates(e),
					image: e.photos[0].src,
				})),
			links: archive.map((e) => ({
				href: `/events/archive#${e.slug}`,
				title: e.title,
				meta: "Discussion & journaling",
			})),
			more: { href: "/events/past", label: "All past events" },
		},
		"/blog": {
			heading: "Latest posts",
			items: posts.map((p) => ({
				href: `/blog/${p.slug}`,
				title: p.title,
				meta: p.author?.name,
				image: p.image,
			})),
			more: { href: "/blog", label: "All posts" },
		},
		"/about": {
			heading: "In the news",
			items: NEWS_COVERAGE.slice(0, 3).map((a) => ({
				href: a.url,
				title: a.title,
				meta: a.publication,
				image: a.image.src,
				external: true,
			})),
			more: { href: "/about", label: "About the club" },
		},
		"/team": {
			heading: "Meet the team",
			items: members.map((m) => ({
				href: "/team",
				title: m.name,
				meta: m.role,
				image: m.photo,
			})),
			more: { href: "/team", label: "The whole team" },
		},
	};
}
