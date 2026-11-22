export const EVENT_CATEGORIES = [
	"Outdoor Adventures",
	"Sports & Fitness",
	"Discussions & Wellness",
	"Socials & Community",
	"Study & Academic Support",
] as const;

export type EventCategory = (typeof EVENT_CATEGORIES)[number];

export interface PastEvent {
	id: string;
	title: string;
	date?: string;
	category: EventCategory;
	description: string;
	imageUrl?: string;
	instagramUrl?: string;
	photos?: string[];
	videos?: string[];
}

export const pastEvents: PastEvent[] = [
	{
		id: "calisthenics-collab",
		title: "MMHC × UBC Calisthenics Club",
		date: "2026-10-20",
		category: "Sports & Fitness",
		description:
			"MMHC teamed up with the UBC Calisthenics Club for an afternoon of movement, fitness, and community. Members had the opportunity to try calisthenics activities, learn from one another, and meet new people.",
		imageUrl: "/events/calisthenics-collab/IMG_3423.jpg",
		instagramUrl: "https://www.instagram.com/p/Dfp5KXJBaF0/",
		videos: [
			"/events/calisthenics-collab/IMG_3424.MOV",
			"/events/calisthenics-collab/IMG_3425.MOV",
			"/events/calisthenics-collab/IMG_3427.MOV",
			"/events/calisthenics-collab/IMG_3428.MOV",
		],
	},

	{
		id: "pace-perspective",
		title: "Pace & Perspective — 5KM Run",
		date: "2026-11-14",
		category: "Sports & Fitness",
		description:
			"MMHC partnered with Mindful Motion for Pace & Perspective, a 5KM community run focused on movement, connection, and mental well-being. The event brought participants together at Body Energy Club on the UBC campus, with support from Body Energy Club.",
		imageUrl: "/events/group-events/pace-perspective.jpg",
	},
];
