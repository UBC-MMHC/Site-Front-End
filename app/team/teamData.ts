/**
 * Meet the Team: edit this file to update the /team page.
 *
 * - Each group renders as its own section, in the order below.
 * - Only `name` and `role` are required; leave anything you don't have out.
 * - Photos: add a square JPEG (up to 800 x 800, under ~200 KB) to `public/team/`
 *   and set `photo: "/team/<file>.jpg"`. Without a photo the card shows initials.
 * - `intro`: one to three sentences in the person's own words.
 * - `instagram` / `linkedin`: full profile URLs, only with the person's OK.
 * - `blogSlugs`: slugs from app/blog/blogData.ts written by this person.
 *
 * Sources: names and 2026–27 roles come from the club's 2026–27 bylaws. Photos,
 * programs, intros and favourite strategies come from each person's slide in the
 * "Meet the 2025 - 2026 Exec Team" Instagram post (instagram.com/p/DUHRafoEr-p,
 * January 2026). Every `TODO(content)` is something we don't have yet: check with
 * the person before filling it in; don't guess.
 */

export interface TeamMember {
	name: string;
	role: string;
	pronouns?: string;
	/** e.g. "Psychology" or "3rd year, Psychology" */
	program?: string;
	intro?: string;
	favouriteStrategy?: string;
	/** Path under /public, e.g. "/team/jane-doe.jpg" */
	photo?: string;
	instagram?: string;
	linkedin?: string;
	blogSlugs?: string[];
}

export interface TeamGroup {
	id: string;
	title: string;
	description?: string;
	members: TeamMember[];
}

/** Shown above the groups, e.g. "2026–27". */
export const TEAM_YEAR = "2026–27";

export const TEAM_GROUPS: TeamGroup[] = [
	{
		id: "presidents",
		title: "Co-Presidents",
		description: "Oversee the club's day-to-day operations and support every initiative.",
		members: [
			{
				name: "Daniel Agapov",
				role: "Co-President",
				program: "Computer Science",
				intro:
					"I grew close with the community because everyone who shows up is thoughtful, open to learning, and interested in personal growth, and the events encourage being proactive about mental health.",
				favouriteStrategy:
					"Practicing Stoicism, by building resilience, being grateful, and focusing on what's in my control",
				photo: "/team/daniel-agapov.jpg",
				blogSlugs: ["creativity-over-consumption"],
			},
			{
				name: "Tanraj Sekhon",
				role: "Co-President",
				program: "Neuroscience",
				intro:
					"I really enjoyed the events and the community, and I wanted to contribute and help support the club.",
				favouriteStrategy: "Talking to friends and family",
				photo: "/team/tanraj-sekhon.jpg",
			},
		],
	},
	{
		id: "executives",
		title: "Executive team",
		description: "Every exec helps out across the club's events and initiatives.",
		members: [
			{
				// TODO(content): last name, program, intro, photo.
				name: "Xander",
				role: "Marketing & Media",
			},
			{
				name: "Michael Moncrieffe",
				role: "VP Internal",
				program: "Political Science",
				intro:
					"I felt the need to be a part of a community with shared values based on the overall goal of self-improvement.",
				favouriteStrategy: "Physical activities, runs or hikes paired with listening to music",
				photo: "/team/michael-moncrieffe.jpg",
			},
			{
				name: "Jagman Sidhu",
				role: "Software",
				program: "Computer Science",
				intro:
					"I went to a couple of events and saw the amazing energy. Everyone had a positive attitude, and I joined to add to this and grow with this community.",
				favouriteStrategy: "Walking",
				photo: "/team/jagman-sidhu.jpg",
			},
			{
				// TODO(content): program, intro, photo.
				name: "Ansh Taparia",
				role: "Software",
			},
			{
				// TODO(content): program, intro, photo.
				name: "Joross Tabliago",
				role: "Discussion Lead",
			},
			{
				name: "Khang Huynh",
				role: "VP Finance",
				program: "Commerce",
				intro:
					"A close friend brought me into the club, and I got closer with a supportive community after listening to different perspectives on relatable experiences that helped inform my own, to the point that I'm overcoming hard times and appreciating life a lot more.",
				favouriteStrategy: "Journaling, socializing and catching up with my friends",
				photo: "/team/khang-huynh.jpg",
			},
			{
				// TODO(content): program, intro, photo.
				name: "CJ Davidson",
				role: "External",
			},
			{
				// TODO(content): program, intro, photo.
				name: "Marcus Woo",
				role: "External",
			},
			{
				// TODO(content): program, intro, photo.
				name: "Michael Xie",
				role: "Finance & Events",
			},
		],
	},
];

/** How filled-in a profile is: the photo counts most, then each answer. */
function profileScore(m: TeamMember): number {
	return (
		(m.photo ? 10 : 0) +
		[m.program, m.intro, m.favouriteStrategy, m.pronouns, m.instagram, m.linkedin].filter(Boolean)
			.length +
		(m.blogSlugs?.length ? 1 : 0)
	);
}

/** Shown first, in this order, wherever they appear; everyone else follows by profile. */
export const LEAD_ORDER = ["Tanraj Sekhon", "Daniel Agapov", "Michael Moncrieffe"];

function leadRank(m: TeamMember): number {
	const i = LEAD_ORDER.indexOf(m.name);
	return i === -1 ? LEAD_ORDER.length : i;
}

/** Leads first, then the fullest profiles; ties keep the order listed above. */
export function sortByProfile(members: TeamMember[]): TeamMember[] {
	return [...members].sort(
		(a, b) => leadRank(a) - leadRank(b) || profileScore(b) - profileScore(a)
	);
}
