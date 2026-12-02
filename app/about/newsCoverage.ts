export interface NewsArticle {
	title: string;
	publication: string;
	/** ISO date (YYYY-MM-DD) as printed on the article. */
	date: string;
	authors: string[];
	/** One-line summary in our own words. */
	summary: string;
	url: string;
	/** Lead photo from the article, saved under /public/news. */
	image: { src: string; alt: string };
}

/** Press coverage of the club, newest first. */
export const NEWS_COVERAGE: NewsArticle[] = [
	{
		title: "Checking in with the UBC Men’s Mental Health Club",
		publication: "The Ubyssey",
		date: "2024-10-17",
		authors: ["Olivia Vos"],
		summary:
			"Two years in, co-founders Alex Beschea and Pierre Kahwaji talk about how the club has grown, its weekly discussions and what new members can expect.",
		url: "https://ubyssey.ca/culture/checking-in-with-the-ubc-mens-mental-health-club/",
		image: {
			src: "/news/ubyssey-2024-checking-in.jpg",
			alt: "MMHC members together, the lead photo from the Ubyssey article",
		},
	},
	{
		title: "Campus Clubs: Men's Mental Health Club",
		publication: "The Ubyssey",
		date: "2022-10-06",
		authors: ["Riya Alluri", "Khushi Patil"],
		summary:
			"A profile from the club's first semester: why it was started, its sober dip at Wreck Beach, and early plans for Movember and Open Up discussion nights.",
		url: "https://ubyssey.ca/culture/campus-clubs-mens-mental-health-club/",
		image: {
			src: "/news/ubyssey-2022-campus-clubs.jpg",
			alt: "The UBC Men's Mental Health Club logo, the lead image from the Ubyssey article",
		},
	},
];
