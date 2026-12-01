// Past events curated from the club's Instagram (@ubcmmhc), with dates checked against the
// club's Google Calendar. Photos live in public/events/past/<id>/.
import type { PastEvent } from "./pastEvents";

const events: PastEvent[] = [
	{
		id: "dip-for-mens-mental-health-2022",
		title: "Dip for Men's Mental Health",
		date: "2022-06-13",
		dateSource: "event",
		category: "Outdoor Adventures",
		description:
			"The club's very first event, held to kick off Men's Health Month: music, snacks and drinks on Wreck Beach, then a dip in the ocean at sunset. The goal was to spread the word about the new club and start building a community that puts mental health first.",
		location: "Wreck Beach",
		photos: [
			{
				src: "/events/past/dip-for-mens-mental-health-2022/01.jpg",
				width: 1000,
				height: 753,
				alt: "Members gathered around a snack table on Wreck Beach",
			},
			{
				src: "/events/past/dip-for-mens-mental-health-2022/02.jpg",
				width: 1000,
				height: 752,
				alt: "People wading into the ocean at Wreck Beach under a cloudy sky",
			},
			{
				src: "/events/past/dip-for-mens-mental-health-2022/03.jpg",
				width: 1000,
				height: 753,
				alt: "A group of members posing on the beach after their dip",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/Ce7fS4gr9hu/",
			"https://www.instagram.com/p/CehvFZHrOde/",
		],
	},
	{
		id: "mental-awareness-event-presentation-2022",
		title: "Presenting at the MENtal Awareness Event",
		date: "2022-07-01",
		dateSource: "post",
		category: "Discussions & Wellness",
		description:
			"To close out Men's Health Month, MMHC presented at the MENtal awareness event run by Cured By Dreams. The talk covered why awareness matters, tips for opening up the conversation, and ending the stigma around men's mental health.",
		location: "Barnside Brewing",
		partners: ["Cured By Dreams", "JTK"],
		photos: [
			{
				src: "/events/past/mental-awareness-event-presentation-2022/01.jpg",
				width: 1000,
				height: 1000,
				alt: "Three MMHC members standing together on a patio",
			},
			{
				src: "/events/past/mental-awareness-event-presentation-2022/02.jpg",
				width: 1000,
				height: 1000,
				alt: "Two MMHC members presenting at a podium inside a brewery",
			},
		],
		instagramUrls: ["https://www.instagram.com/p/Cfe01DPvh0t/"],
	},
	{
		id: "imagine-day-2022",
		title: "Imagine Day 2022",
		date: "2022-09-10",
		dateSource: "post",
		category: "Socials & Community",
		description:
			"MMHC's first Imagine Day booth, welcoming new students to UBC. The execs had a steady stream of conversations with students who stopped by, and pointed everyone to Clubs Day next.",
		location: "UBC campus",
		photos: [
			{
				src: "/events/past/imagine-day-2022/01.jpg",
				width: 1000,
				height: 1000,
				alt: "MMHC execs behind their booth table with the club banner",
			},
			{
				src: "/events/past/imagine-day-2022/02.jpg",
				width: 1000,
				height: 1000,
				alt: "Students chatting with execs at the MMHC booth",
			},
		],
		instagramUrls: ["https://www.instagram.com/p/CiWMJIBpc3y/"],
	},
	{
		id: "outdoor-yoga-2022",
		title: "Outdoor Yoga",
		date: "2022-10-16",
		dateSource: "event",
		category: "Sports & Fitness",
		description:
			"MMHC's first social event of the school year: an outdoor yoga session on the grass with the UBC Yoga Club, free for anyone following both clubs. All you needed was a mat or a towel.",
		location: "Reconciliation Pole, UBC",
		partners: ["UBC Yoga Club"],
		photos: [
			{
				src: "/events/past/outdoor-yoga-2022/01.jpg",
				width: 800,
				height: 1000,
				alt: "Group photo of yoga participants on the grass next to the MMHC banner",
			},
			{
				src: "/events/past/outdoor-yoga-2022/02.jpg",
				width: 800,
				height: 1000,
				alt: "Participants holding a yoga pose on mats outdoors",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/Cj1YbgrPp8z/",
			"https://www.instagram.com/p/CjmQtVoL-CP/",
		],
	},
	{
		id: "amazing-race-2022",
		title: "The Amazing Race 2022",
		date: "2022-11-22",
		dateSource: "event",
		category: "Socials & Community",
		description:
			"MMHC ran a checkpoint at The Amazing Race, a collaborative race for mental health. The checkpoint challenged teams' bodies and minds with riddles and yoga poses.",
		photos: [
			{
				src: "/events/past/amazing-race-2022/01.jpg",
				width: 1000,
				height: 1000,
				alt: "Amazing Race participants and organizers posing together in a classroom",
			},
			{
				src: "/events/past/amazing-race-2022/02.jpg",
				width: 1000,
				height: 1000,
				alt: "Two participants balancing in a yoga pose at the MMHC checkpoint",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/ClcFnWwS-4F/",
			"https://www.instagram.com/p/CkRZTs5SXar/",
		],
	},
	{
		id: "strike-out-for-mens-health-2022",
		title: "Strike Out for Men's Health",
		date: "2022-11-28",
		dateSource: "event",
		category: "Socials & Community",
		description:
			"A Movember fundraiser with UBC Baseball: test your throwing speed, grab a donut and compete for prizes. The fastest pitch of the day hit 88 mph, and all proceeds went to the Movember Foundation.",
		location: "Turf field by the Nest",
		partners: ["UBC Baseball"],
		photos: [
			{
				src: "/events/past/strike-out-for-mens-health-2022/01.jpg",
				width: 1000,
				height: 750,
				alt: "MMHC and UBC Baseball members posing under a tent on the turf field",
			},
			{
				src: "/events/past/strike-out-for-mens-health-2022/02.jpg",
				width: 1000,
				height: 753,
				alt: "A participant pitching a baseball on the turf field",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/Clm0IOCpWg0/",
			"https://www.instagram.com/p/ClelTcnSXGq/",
			"https://www.instagram.com/p/CkcAtIIPXY9/",
		],
	},
	{
		id: "movember-hot-cocoa-sale-2022",
		title: "Movember Hot Cocoa Sale",
		date: "2022-11-28",
		dateSource: "post",
		category: "Socials & Community",
		description:
			"A hot cocoa sale on campus for Movember. Every dollar collected was donated to the Movember Foundation.",
		photos: [
			{
				src: "/events/past/movember-hot-cocoa-sale-2022/01.jpg",
				width: 1000,
				height: 1000,
				alt: "Execs smiling behind the hot cocoa table",
			},
			{
				src: "/events/past/movember-hot-cocoa-sale-2022/02.jpg",
				width: 1000,
				height: 1000,
				alt: "The hot cocoa stand with the MMHC banner",
			},
		],
		instagramUrls: ["https://www.instagram.com/p/ClheqAJP3lt/"],
	},
	{
		id: "open-up-discussions-winter-2023",
		title: "Open Up discussions (Winter 2023)",
		date: "2023-01-31",
		endDate: "2023-03-30",
		dateSource: "post",
		category: "Discussions & Wellness",
		description:
			"Open Up is MMHC's discussion night: a room of guys having honest, constructive conversations about mental health and life, whether that means sharing a struggle or asking for advice. The first one ran for more than two hours, and the series continued through the term.",
		location: "Irving K. Barber Learning Centre",
		photos: [
			{
				src: "/events/past/open-up-discussions-winter-2023/01.jpg",
				width: 1000,
				height: 1000,
				alt: "Members posing beside the MMHC banner after the first Open Up event",
			},
			{
				src: "/events/past/open-up-discussions-winter-2023/02.jpg",
				width: 1000,
				height: 1000,
				alt: "Slide with an Open Up prompt: What's holding you back from becoming the ideal version of yourself?",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/CoGD5VKSqlc/",
			"https://www.instagram.com/p/CnxjiSoy_7q/",
			"https://www.instagram.com/p/CpLrH2Yyol6/",
			"https://www.instagram.com/p/Cqbh04zvi12/",
		],
	},
	{
		id: "counselling-information-webinar-2023",
		title: "Counselling Information Webinar",
		date: "2023-02-06",
		dateSource: "event",
		category: "Discussions & Wellness",
		description:
			"Ahead of midterms, MMHC hosted a Zoom webinar with psychiatrist Dr. Daniel Vigo on how students can access counselling. The club shared that UBC's student health plan covered $1,250 a year for therapy at the time, plus slides on starting counselling and getting reimbursed.",
		location: "Zoom",
		photos: [
			{
				src: "/events/past/counselling-information-webinar-2023/01.jpg",
				width: 1000,
				height: 1000,
				alt: "Poster for the Counselling Information Webinar with guest speaker Dr. Daniel Vigo",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/CogWkWCL4-G/",
			"https://www.instagram.com/p/CoGi0XRrO0-/",
		],
	},
	{
		id: "meditation-session-2023",
		title: "Meditation Session",
		date: "2023-02-17",
		dateSource: "event",
		category: "Discussions & Wellness",
		description:
			"A calm, guided meditation session just before midterm season, run with instructor Srjean and the UBC Pilates Club. Everyone was welcome.",
		partners: ["UBC Pilates Club"],
		photos: [
			{
				src: "/events/past/meditation-session-2023/01.jpg",
				width: 1000,
				height: 750,
				alt: "Participants seated on yoga mats in a studio during the meditation",
			},
			{
				src: "/events/past/meditation-session-2023/02.jpg",
				width: 1000,
				height: 750,
				alt: "A circle of participants meditating on mats",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/CpB_ZZdrl8N/",
			"https://www.instagram.com/p/Coqabt5vLpx/",
		],
	},
	{
		id: "vsmile-mental-health-workshop-2023",
		title: "Mental Health as a Student workshop",
		date: "2023-03-20",
		dateSource: "event",
		category: "Discussions & Wellness",
		description:
			"An educational workshop led by the VSmile Foundation on mental health as a student and practical self-care. Takeaways included making room for self-care on bad days and finding communities where you can open up.",
		location: "Irving K. Barber Learning Centre",
		partners: ["VSmile Foundation"],
		photos: [
			{
				src: "/events/past/vsmile-mental-health-workshop-2023/01.jpg",
				width: 1000,
				height: 1000,
				alt: "Workshop attendees posing in front of the MMHC banner",
			},
			{
				src: "/events/past/vsmile-mental-health-workshop-2023/02.jpg",
				width: 1000,
				height: 1000,
				alt: "Slide with a takeaway from the workshop about self-care",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/CqHEPmCvJ7-/",
			"https://www.instagram.com/p/Cp2zVB9p20t/",
		],
	},
	{
		id: "muay-thai-2023",
		title: "Muay Thai with UBC Muaythai Club",
		date: "2023-03-21",
		dateSource: "event",
		category: "Sports & Fitness",
		description:
			"A Muay Thai session taught by the UBC Muaythai Club to let off some steam during midterms, open to members of either club.",
		partners: ["UBC Muaythai Club"],
		photos: [
			{
				src: "/events/past/muay-thai-2023/01.jpg",
				width: 800,
				height: 1000,
				alt: "A participant throwing a kick at pads held by a partner",
			},
			{
				src: "/events/past/muay-thai-2023/02.jpg",
				width: 800,
				height: 1000,
				alt: "Two participants practising strikes with pads",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/CqMKnYpPbeR/",
			"https://www.instagram.com/p/Cp5_tmhSw9k/",
			"https://www.instagram.com/p/CqYlWAxgLJC/",
		],
		reel: {
			shortcode: "CqYlWAxgLJC",
			poster: "/events/past/muay-thai-2023/video-poster.jpg",
		},
	},
	{
		id: "jack-talk-2023",
		title: "Jack Talk presentations and panel",
		date: "2023-04-03",
		dateSource: "post",
		category: "Discussions & Wellness",
		description:
			"MMHC took part in Jack.org UBC's Jack Talk presentations and panel discussions, an open conversation aimed at breaking down the barriers around mental health.",
		partners: ["Jack.org UBC"],
		photos: [
			{
				src: "/events/past/jack-talk-2023/01.jpg",
				width: 633,
				height: 475,
				alt: "MMHC members with Jack.org UBC organizers beside a Jack.org banner",
			},
			{
				src: "/events/past/jack-talk-2023/02.jpg",
				width: 722,
				height: 543,
				alt: "Audience in a lecture hall during the panel discussion",
			},
		],
		instagramUrls: ["https://www.instagram.com/p/CqlnG4CPqWF/"],
	},
	{
		id: "imagine-day-2023",
		title: "Imagine Day 2023",
		date: "2023-09-05",
		dateSource: "event",
		category: "Socials & Community",
		description:
			"The MMHC booth at Imagine Day 2023, meeting new students on their first day and inviting them to Open Up sessions and Clubs Day.",
		location: "UBC campus",
		photos: [
			{
				src: "/events/past/imagine-day-2023/01.jpg",
				width: 800,
				height: 1000,
				alt: "Execs standing by the MMHC banner at Imagine Day",
			},
			{
				src: "/events/past/imagine-day-2023/02.jpg",
				width: 800,
				height: 1000,
				alt: "An exec shaking hands with a student at the booth",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/CxMe_4qLRsU/",
			"https://www.instagram.com/p/CwxwTsMxP9r/",
			"https://www.instagram.com/p/Cw1UjIvLM9a/",
		],
	},
	{
		id: "wreck-beach-outing-2023",
		title: "Wreck Beach outing",
		date: "2023-09-07",
		dateSource: "event",
		category: "Outdoor Adventures",
		description: "A sunset trip down to Wreck Beach at the start of the school year.",
		location: "Wreck Beach",
		photos: [
			{
				src: "/events/past/wreck-beach-outing-2023/01.jpg",
				width: 800,
				height: 1000,
				alt: "A line of members standing in the ocean at sunset",
			},
			{
				src: "/events/past/wreck-beach-outing-2023/02.jpg",
				width: 720,
				height: 900,
				alt: "Members in the water at Wreck Beach as the sun sets",
			},
		],
		instagramUrls: ["https://www.instagram.com/p/Cw8pJ0WS1s6/"],
	},
	{
		id: "discussions-fall-2023",
		title: "Open Up and Stoic discussions (Fall 2023)",
		date: "2023-09-13",
		endDate: "2023-11-29",
		dateSource: "event",
		category: "Discussions & Wellness",
		description:
			"A term of discussion nights: Open Up sessions, Stoic discussions on finding purpose, rational thinking and self-discipline, and the club's first journaling event, where members practised three kinds of journaling and talked about when each one helps.",
		photos: [
			{
				src: "/events/past/discussions-fall-2023/01.jpg",
				width: 1000,
				height: 753,
				alt: "Small groups talking around tables at the first Open Up of the year",
			},
			{
				src: "/events/past/discussions-fall-2023/02.jpg",
				width: 800,
				height: 1000,
				alt: "Attendees of the first Stoic Discussion posing in front of the banner",
			},
			{
				src: "/events/past/discussions-fall-2023/03.jpg",
				width: 800,
				height: 1000,
				alt: "Members gathered after the first journaling event",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/CxO6XBMJM0g/",
			"https://www.instagram.com/p/CyHjE4UJS9B/",
			"https://www.instagram.com/p/CyUrHi5rKGM/",
			"https://www.instagram.com/p/CzSMJmtvUJn/",
			"https://www.instagram.com/p/C0VORUmRJhs/",
			"https://www.instagram.com/p/C0GDC69LzkX/",
		],
		sessions: [
			{
				date: "2023-09-13",
				title: "Open Up: first of the year",
				instagramUrl: "https://www.instagram.com/p/CxO6XBMJM0g/",
			},
			{
				date: "2023-09-27",
				title: "Stoic discussion: Finding Purpose",
				instagramUrl: "https://www.instagram.com/p/CyHjE4UJS9B/",
			},
			{
				date: "2023-10-11",
				title: "Journaling event (Nest 2528)",
				instagramUrl: "https://www.instagram.com/p/CyUrHi5rKGM/",
			},
			{
				date: "2023-10-18",
				title: "Open Up #2",
				instagramUrl: "https://www.instagram.com/p/CyZkXprJmi-/",
			},
			{
				date: "2023-11-01",
				title: "Stoic discussion: Rational Thinking",
				instagramUrl: "https://www.instagram.com/p/CzSMJmtvUJn/",
			},
			{
				date: "2023-11-22",
				title: "Stoic discussion: Self-Discipline",
				instagramUrl: "https://www.instagram.com/p/C0VORUmRJhs/",
			},
			{
				date: "2023-11-29",
				title: "Open Up #3 (Nest 2528)",
				instagramUrl: "https://www.instagram.com/p/C0GDC69LzkX/",
			},
		],
	},
	{
		id: "grit-challenges-fall-2023",
		title: "Grit challenges (Fall 2023)",
		date: "2023-10-08",
		endDate: "2023-11-02",
		dateSource: "post",
		category: "Outdoor Adventures",
		description:
			"Grit challenges are MMHC's discipline-building sessions. This term that meant early-morning cold plunges at Wreck Beach and group runs.",
		location: "Wreck Beach",
		photos: [
			{
				src: "/events/past/grit-challenges-fall-2023/01.jpg",
				width: 800,
				height: 1000,
				alt: "Members standing on Wreck Beach at sunrise before a cold plunge",
			},
			{
				src: "/events/past/grit-challenges-fall-2023/02.jpg",
				width: 800,
				height: 1000,
				alt: "Two members on the beach after a plunge",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/CyKbL-nLsrL/",
			"https://www.instagram.com/p/CycpAxxL-9m/",
			"https://www.instagram.com/p/CyMZh4KSUYP/",
			"https://www.instagram.com/p/CzKXM-zPtV9/",
		],
		reel: {
			shortcode: "CycpAxxL-9m",
			poster: "/events/past/grit-challenges-fall-2023/video-poster.jpg",
		},
	},
	{
		id: "agape-volunteering-nov-2023",
		title: "Volunteering with UBC Agapé Outreach",
		date: "2023-11-03",
		dateSource: "event",
		category: "Socials & Community",
		description:
			"MMHC's first collaboration of the year with UBC Agapé Outreach: supporting Vancouver's homeless community by handing out supplies and hearing people's stories.",
		partners: ["UBC Agapé Outreach"],
		photos: [
			{
				src: "/events/past/agape-volunteering-nov-2023/01.jpg",
				width: 800,
				height: 1000,
				alt: "Volunteers posing together downtown before the outing",
			},
			{
				src: "/events/past/agape-volunteering-nov-2023/02.jpg",
				width: 800,
				height: 1000,
				alt: "Volunteers standing under an awning in the evening",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/CzXz5dYrP6M/",
			"https://www.instagram.com/p/CzFwVjEr6T7/",
		],
	},
	{
		id: "vsmile-burnout-workshop-2023",
		title: "Battling Student Burnout workshop",
		date: "2023-11-08",
		dateSource: "event",
		category: "Discussions & Wellness",
		description:
			"The VSmile Foundation led a discussion on battling student burnout and building self-care strategies. The slides were shared afterwards on the club's Linktree.",
		location: "Nest 2528",
		partners: ["VSmile Foundation"],
		photos: [
			{
				src: "/events/past/vsmile-burnout-workshop-2023/01.jpg",
				width: 800,
				height: 1000,
				alt: "Workshop attendees posing in a meeting room",
			},
			{
				src: "/events/past/vsmile-burnout-workshop-2023/02.jpg",
				width: 800,
				height: 1000,
				alt: "Presentation slide titled How To Tackle Burnout",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/Czj237jSU4k/",
			"https://www.instagram.com/p/CzRn2b5PrLF/",
		],
	},
	{
		id: "movie-night-dead-poets-society-2023",
		title: "Movie Night: Dead Poets Society",
		date: "2023-11-10",
		dateSource: "event",
		category: "Socials & Community",
		description:
			"MMHC's movie night fundraiser: a screening of Dead Poets Society, open to everyone, with snacks sold to support the club.",
		location: "Life Theatre",
		photos: [
			{
				src: "/events/past/movie-night-dead-poets-society-2023/01.jpg",
				width: 800,
				height: 1000,
				alt: "Dead Poets Society playing on the big screen in a theatre",
			},
			{
				src: "/events/past/movie-night-dead-poets-society-2023/02.jpg",
				width: 800,
				height: 1000,
				alt: "The MMHC banner at the theatre entrance",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/Cz0JuNsuHkD/",
			"https://www.instagram.com/p/CzVLiaQLC2t/",
		],
	},
	{
		id: "myth-busting-mens-mental-health-2023",
		title: "Myth Busting: Men's Mental Health",
		date: "2023-11-28",
		dateSource: "event",
		category: "Discussions & Wellness",
		description:
			"A Movember-themed event hosted by Jack.org UBC, with trivia and panel discussions led by MMHC members on important issues in men's mental health. All genders were welcome.",
		partners: ["Jack.org UBC"],
		photos: [
			{
				src: "/events/past/myth-busting-mens-mental-health-2023/01.jpg",
				width: 800,
				height: 1000,
				alt: "Panelists and attendees posing together after the event",
			},
			{
				src: "/events/past/myth-busting-mens-mental-health-2023/02.jpg",
				width: 800,
				height: 1000,
				alt: "Attendees seated at round tables during the discussion",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/C0e4kTZPItQ/",
			"https://www.instagram.com/p/Cz92FT0Pnxx/",
		],
	},
	{
		id: "hot-cocoa-sale-2023",
		title: "Holiday Hot Cocoa Sale 2023",
		date: "2023-12-22",
		dateSource: "post",
		category: "Socials & Community",
		description:
			"The 2023 edition of MMHC's hot cocoa sale, spreading some Christmas cheer on campus.",
		photos: [
			{
				src: "/events/past/hot-cocoa-sale-2023/01.jpg",
				width: 562,
				height: 1000,
				alt: "The MMHC banner at the hot cocoa stand",
			},
		],
		instagramUrls: ["https://www.instagram.com/p/C1LFjk7vd3G/"],
		reel: {
			shortcode: "C1LFjk7vd3G",
			poster: "/events/past/hot-cocoa-sale-2023/01.jpg",
		},
	},
	{
		id: "discussions-winter-2024",
		title: "Discussions and journaling (Winter 2024)",
		date: "2024-01-24",
		endDate: "2024-04-03",
		dateSource: "event",
		category: "Discussions & Wellness",
		description:
			"The winter term's discussion series mixed Open Up nights, Stoic talks and themed discussions on relationships and framing, plus two journaling sessions on building reflective journaling into a regular habit.",
		photos: [
			{
				src: "/events/past/discussions-winter-2024/01.jpg",
				width: 800,
				height: 1000,
				alt: "Members posing after the themed discussion on relationships",
			},
			{
				src: "/events/past/discussions-winter-2024/02.jpg",
				width: 800,
				height: 1000,
				alt: "Small-group conversation around classroom tables",
			},
			{
				src: "/events/past/discussions-winter-2024/03.jpg",
				width: 800,
				height: 1000,
				alt: "Members journaling during the first journaling event of 2024",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/C3BrS4CPqym/",
			"https://www.instagram.com/p/C26FI0UxV27/",
			"https://www.instagram.com/p/C3Q6ZS9PzCE/",
			"https://www.instagram.com/p/C4Ev_nDRhhd/",
			"https://www.instagram.com/p/C4cJaQDLecF/",
			"https://www.instagram.com/p/C4mVyTGL-m7/",
			"https://www.instagram.com/p/C5M7YYNR6cY/",
			"https://www.instagram.com/p/C5XIpuwJv3w/",
		],
		reel: {
			shortcode: "C3BrS4CPqym",
			poster: "/events/past/discussions-winter-2024/video-poster.jpg",
		},
		sessions: [
			{
				date: "2024-01-24",
				title: "Open Up: first of the year",
				instagramUrl: "https://www.instagram.com/p/C3BrS4CPqym/",
			},
			{
				date: "2024-01-31",
				title: "Stoic talk: Self-Accountability",
				instagramUrl: "https://www.instagram.com/p/C26FI0UxV27/",
			},
			{
				date: "2024-02-07",
				title: "Themed discussion: Relationships",
				instagramUrl: "https://www.instagram.com/p/C3Q6ZS9PzCE/",
			},
			{
				date: "2024-02-28",
				title: "Journaling event (IRC B75)",
				instagramUrl: "https://www.instagram.com/p/C4Ev_nDRhhd/",
			},
			{
				date: "2024-03-06",
				title: "The Power of Framing and Changing Expectations",
				instagramUrl: "https://www.instagram.com/p/C4cJaQDLecF/",
			},
			{
				date: "2024-03-13",
				title: "Stoic talk: The Power of the Present",
				instagramUrl: "https://www.instagram.com/p/C4mVyTGL-m7/",
			},
			{
				date: "2024-03-27",
				title: "Final journaling session (IRC B75)",
				instagramUrl: "https://www.instagram.com/p/C5M7YYNR6cY/",
			},
			{
				date: "2024-04-03",
				title: "Relationships, part 2",
				instagramUrl: "https://www.instagram.com/p/C5XIpuwJv3w/",
			},
		],
	},
	{
		id: "grit-challenges-winter-2024",
		title: "Grit challenges (Winter 2024)",
		date: "2024-02-01",
		endDate: "2024-04-04",
		dateSource: "event",
		category: "Outdoor Adventures",
		description:
			"Winter grit challenges started with a steam room and sauna session at the UBC Aquatic Centre and moved on to 8 a.m. cold plunges at Wreck Beach, finishing with a final plunge of the year.",
		photos: [
			{
				src: "/events/past/grit-challenges-winter-2024/01.jpg",
				width: 1000,
				height: 1000,
				alt: "Members taking a selfie after the sauna session",
			},
			{
				src: "/events/past/grit-challenges-winter-2024/02.jpg",
				width: 562,
				height: 1000,
				alt: "Two members walking into the water at Wreck Beach in the morning",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/C28r9o5RPk4/",
			"https://www.instagram.com/p/C2tBk1HPH3I/",
			"https://www.instagram.com/p/C4hK8Cmrfbe/",
			"https://www.instagram.com/p/C4W-RG6RUKx/",
			"https://www.instagram.com/p/C5J04mmy8OY/",
		],
		reel: {
			shortcode: "C4hK8Cmrfbe",
			poster: "/events/past/grit-challenges-winter-2024/02.jpg",
		},
		sessions: [
			{
				date: "2024-02-01",
				title: "Steam room and sauna (UBC Aquatic Centre)",
				instagramUrl: "https://www.instagram.com/p/C28r9o5RPk4/",
			},
			{
				date: "2024-03-14",
				title: "Morning cold plunge at Wreck Beach",
				instagramUrl: "https://www.instagram.com/p/C4hK8Cmrfbe/",
			},
			{
				date: "2024-04-04",
				title: "Final cold plunge of the year",
				instagramUrl: "https://www.instagram.com/p/C5J04mmy8OY/",
			},
		],
	},
	{
		id: "muay-thai-2024",
		title: "Muay Thai with UBC Muaythai Club",
		date: "2024-03-07",
		dateSource: "event",
		category: "Sports & Fitness",
		description:
			"A free Muay Thai session taught by the UBC Muaythai Club, with two pairs of Hayabusa boxing gloves given away. The turnout was huge.",
		location: "Nest Great Hall North",
		partners: ["UBC Muaythai Club"],
		photos: [
			{
				src: "/events/past/muay-thai-2024/01.jpg",
				width: 1000,
				height: 750,
				alt: "A large group photo of participants in the Great Hall",
			},
			{
				src: "/events/past/muay-thai-2024/02.jpg",
				width: 1000,
				height: 753,
				alt: "A participant striking pads held by a coach",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/C4ejfUrRgb8/",
			"https://www.instagram.com/p/C4CFq5nvd80/",
			"https://www.instagram.com/p/C49rankL8h0/",
		],
		reel: {
			shortcode: "C49rankL8h0",
			poster: "/events/past/muay-thai-2024/video-poster.jpg",
		},
	},
	{
		id: "public-speaking-workshop-2024",
		title: "Public Speaking Workshop",
		date: "2024-03-21",
		dateSource: "event",
		category: "Discussions & Wellness",
		description:
			"A workshop with UBC Toastmasters on building self-confidence through public speaking, for class presentations or nervous moments in social settings.",
		partners: ["UBC Toastmasters"],
		photos: [
			{
				src: "/events/past/public-speaking-workshop-2024/01.jpg",
				width: 800,
				height: 1000,
				alt: "Workshop participants posing together",
			},
			{
				src: "/events/past/public-speaking-workshop-2024/02.jpg",
				width: 800,
				height: 1000,
				alt: "A speaker presenting in front of a projected slide",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/C5ACui8xAcU/",
			"https://www.instagram.com/p/C4oslOrv6sT/",
		],
	},
	{
		id: "midterm-study-session-2024",
		title: "Midterm Study Session",
		date: "2024-03-23",
		dateSource: "post",
		category: "Study & Academic Support",
		description:
			"A week off from mindfulness events to study together for midterms, with snacks provided and everyone holding each other accountable.",
		photos: [
			{
				src: "/events/past/midterm-study-session-2024/01.jpg",
				width: 1000,
				height: 1000,
				alt: "Members studying at tables in a quiet room",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/C43f59OSHwv/",
			"https://www.instagram.com/p/C4o3K56vKY6/",
		],
	},
	{
		id: "agape-volunteering-mar-2024",
		title: "Volunteering at Guru Nanak's Free Kitchen",
		date: "2024-03-23",
		dateSource: "event",
		category: "Socials & Community",
		description:
			"Volunteering with UBC Agapé Outreach and Guru Nanak's Free Kitchen, serving hot, nutritious food to Vancouver's homeless community.",
		partners: ["UBC Agapé Outreach", "Guru Nanak's Free Kitchen"],
		photos: [
			{
				src: "/events/past/agape-volunteering-mar-2024/01.jpg",
				width: 800,
				height: 1000,
				alt: "Volunteers posing in front of the Guru Nanak's Free Kitchen sign",
			},
			{
				src: "/events/past/agape-volunteering-mar-2024/02.jpg",
				width: 800,
				height: 1000,
				alt: "Volunteers serving food under a tent",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/C5CoQMoLnUh/",
			"https://www.instagram.com/p/C4rjCPzLOCp/",
		],
	},
	{
		id: "pet-therapy-2024",
		title: "Pet Therapy",
		date: "2024-03-28",
		dateSource: "event",
		category: "Discussions & Wellness",
		description:
			"A pet therapy session with UBC PAW where everyone was welcome to meet the dogs and puppies and give them treats, toys and lots of attention.",
		partners: ["UBC PAW"],
		photos: [
			{
				src: "/events/past/pet-therapy-2024/01.jpg",
				width: 702,
				height: 878,
				alt: "Organizers from MMHC and UBC PAW posing with a dog",
			},
			{
				src: "/events/past/pet-therapy-2024/02.jpg",
				width: 800,
				height: 1000,
				alt: "Students sitting on the floor petting a therapy dog",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/C5PcdMXRl0h/",
			"https://www.instagram.com/p/C486fbDyZGj/",
			"https://www.instagram.com/p/C5Zpt6qpwIS/",
		],
		reel: {
			shortcode: "C5Zpt6qpwIS",
			poster: "/events/past/pet-therapy-2024/video-poster.jpg",
		},
	},
	{
		id: "storm-the-wall-2024",
		title: "Storm The Wall 2024",
		date: "2024-03-29",
		dateSource: "post",
		category: "Sports & Fitness",
		description:
			"MMHC's presidents represented the club at Storm The Wall, UBC's relay race that ends with teams scaling a wall.",
		photos: [
			{
				src: "/events/past/storm-the-wall-2024/01.jpg",
				width: 802,
				height: 1000,
				alt: "Teammates helping each other climb over the wall",
			},
			{
				src: "/events/past/storm-the-wall-2024/02.jpg",
				width: 802,
				height: 1000,
				alt: "The team sitting on top of the wall",
			},
		],
		instagramUrls: ["https://www.instagram.com/p/C5HhSeHP4Lo/"],
	},
	{
		id: "imagine-day-2024",
		title: "Imagine Day 2024",
		date: "2024-09-17",
		dateSource: "post",
		category: "Socials & Community",
		description:
			"The MMHC booth at Imagine Day 2024, where new students stopped by to chat and left positive messages on the club's board.",
		location: "UBC campus",
		photos: [
			{
				src: "/events/past/imagine-day-2024/01.jpg",
				width: 562,
				height: 1000,
				alt: "Students gathered at the MMHC booth on Imagine Day",
			},
		],
		instagramUrls: ["https://www.instagram.com/p/DADD7C5uUq9/"],
		reel: {
			shortcode: "DADD7C5uUq9",
			poster: "/events/past/imagine-day-2024/01.jpg",
		},
	},
	{
		id: "discussions-fall-2024",
		title: "Themed discussions and journaling (Fall 2024)",
		date: "2024-09-10",
		endDate: "2024-12-03",
		dateSource: "event",
		category: "Discussions & Wellness",
		description:
			"Weekly Tuesday discussions through the fall, from Open Up and Finding Purpose to Atomic Habits, academic success, negative thinking and addiction, plus two journaling sessions. The term closed with Quote Unquote, a discussion of quotes run with the Quote Droplet app.",
		photos: [
			{
				src: "/events/past/discussions-fall-2024/01.jpg",
				width: 1000,
				height: 750,
				alt: "Members posing after the Atomic Habits discussion",
			},
			{
				src: "/events/past/discussions-fall-2024/02.jpg",
				width: 1000,
				height: 1000,
				alt: "Attendees in front of a screen reading Crack the Code",
			},
			{
				src: "/events/past/discussions-fall-2024/03.jpg",
				width: 1000,
				height: 753,
				alt: "A speaker presenting Journaling to Dig Deeper",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/C_6eObsyx0J/",
			"https://www.instagram.com/p/DALvYO_xIhO/",
			"https://www.instagram.com/p/DAlpqm_x0-R/",
			"https://www.instagram.com/p/DBEcX6bxko6/",
			"https://www.instagram.com/p/DA6QCeVRQ1-/",
			"https://www.instagram.com/p/DBeUImwvQMF/",
			"https://www.instagram.com/p/DBnlfMtx467/",
			"https://www.instagram.com/p/DCdAgriylhF/",
			"https://www.instagram.com/p/DDA3WWfSHC6/",
			"https://www.instagram.com/p/DDRXKhzSeUY/",
			"https://www.instagram.com/p/DDD-cJwRCX-/",
		],
		sessions: [
			{
				date: "2024-09-10",
				title: "Open Up: first of the year",
				instagramUrl: "https://www.instagram.com/p/C_6eObsyx0J/",
			},
			{
				date: "2024-09-17",
				title: "Finding Purpose",
				instagramUrl: "https://www.instagram.com/p/DALvYO_xIhO/",
			},
			{
				date: "2024-09-24",
				title: "Essentials of Journaling",
				instagramUrl: "https://www.instagram.com/p/DAlpqm_x0-R/",
			},
			{
				date: "2024-10-01",
				title: "Health is Wealth",
				instagramUrl: "https://www.instagram.com/p/DBEcX6bxko6/",
			},
			{
				date: "2024-10-08",
				title: "Atomic Habits",
				instagramUrl: "https://www.instagram.com/p/DA6QCeVRQ1-/",
			},
			{
				date: "2024-10-15",
				title: "Crack the Code: getting better grades",
				instagramUrl: "https://www.instagram.com/p/DBeUImwvQMF/",
			},
			{
				date: "2024-10-22",
				title: "Escape Negative Thinking",
				instagramUrl: "https://www.instagram.com/p/DBnlfMtx467/",
			},
			{
				date: "2024-11-05",
				title: "Journaling to Dig Deeper",
				instagramUrl: "https://www.instagram.com/p/DCdAgriylhF/",
			},
			{
				date: "2024-11-19",
				title: "How to Break Addiction",
				instagramUrl: "https://www.instagram.com/p/DDA3WWfSHC6/",
			},
			{
				date: "2024-11-26",
				title: "Matching Actions to Words",
				instagramUrl: "https://www.instagram.com/p/DDRXKhzSeUY/",
			},
			{
				date: "2024-12-03",
				title: "Quote Unquote: Exploring Perspectives (IKB 155)",
				instagramUrl: "https://www.instagram.com/p/DDD-cJwRCX-/",
			},
		],
	},
	{
		id: "grit-challenges-fall-2024",
		title: "Grit challenges (Fall 2024)",
		date: "2024-09-05",
		endDate: "2024-12-05",
		dateSource: "event",
		category: "Outdoor Adventures",
		description:
			"Thursday grit challenges all term: sunset cold plunges from the top of the Wreck Beach stairs, 7 a.m. runs followed by a plunge, and sauna sessions.",
		location: "Wreck Beach",
		photos: [
			{
				src: "/events/past/grit-challenges-fall-2024/01.jpg",
				width: 1000,
				height: 750,
				alt: "Members lined up on Wreck Beach after a sunset cold plunge",
			},
			{
				src: "/events/past/grit-challenges-fall-2024/02.jpg",
				width: 1000,
				height: 1000,
				alt: "Members smiling after the sauna grit challenge",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/C_eA1_NSnCA/",
			"https://www.instagram.com/p/C_4RqIRJD8U/",
			"https://www.instagram.com/p/DAr_xFgRhqx/",
			"https://www.instagram.com/p/DBfQ6OIvfGy/",
			"https://www.instagram.com/p/DB90tqrSElR/",
			"https://www.instagram.com/p/DDNmAsEyeb7/",
		],
		reel: {
			shortcode: "C_4RqIRJD8U",
			poster: "/events/past/grit-challenges-fall-2024/video-poster.jpg",
		},
	},
	{
		id: "agape-volunteering-fall-2024",
		title: "Volunteering with UBC Agapé Outreach (Fall 2024)",
		date: "2024-09-14",
		endDate: "2024-12-08",
		dateSource: "event",
		category: "Socials & Community",
		description:
			"Monthly volunteering with UBC Agapé Outreach and Guru Nanak's Free Kitchen, helping to serve food to the unhoused community in Vancouver.",
		location: "Downtown Eastside, Vancouver",
		partners: ["UBC Agapé Outreach", "Guru Nanak's Free Kitchen"],
		photos: [
			{
				src: "/events/past/agape-volunteering-fall-2024/01.jpg",
				width: 1000,
				height: 562,
				alt: "Volunteers posing in front of the Guru Nanak's Free Kitchen sign",
			},
			{
				src: "/events/past/agape-volunteering-fall-2024/02.jpg",
				width: 800,
				height: 1000,
				alt: "A volunteer in an MMHC shirt serving food",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/DAPfSSTPh2o/",
			"https://www.instagram.com/p/DBX-Q1exl4u/",
			"https://www.instagram.com/p/DDVaN_DSsk3/",
			"https://www.instagram.com/p/C_tPLspSTcl/",
			"https://www.instagram.com/p/DAmQsY5yb6X/",
		],
		sessions: [
			{
				date: "2024-09-14",
				title: "Volunteering with UBC Agapé and GNFK",
				instagramUrl: "https://www.instagram.com/p/DAPfSSTPh2o/",
			},
			{
				date: "2024-10-05",
				title: "Second monthly volunteering day",
				instagramUrl: "https://www.instagram.com/p/DBX-Q1exl4u/",
			},
		],
	},
	{
		id: "magic-night-2024",
		title: "Magic Night with UBC Magic Club",
		date: "2024-10-29",
		dateSource: "post",
		category: "Socials & Community",
		description:
			"An evening with the UBC Magic Club, who taught members a few tricks to take home.",
		location: "Irving K. Barber Learning Centre",
		partners: ["UBC Magic Club"],
		photos: [
			{
				src: "/events/past/magic-night-2024/01.jpg",
				width: 800,
				height: 1000,
				alt: "Attendees posing in front of a projected Magic Night slide",
			},
			{
				src: "/events/past/magic-night-2024/02.jpg",
				width: 720,
				height: 900,
				alt: "A card trick being performed on a small table",
			},
		],
		instagramUrls: ["https://www.instagram.com/p/DBuokF1S5Yv/"],
	},
	{
		id: "campus-cleanup-2024",
		title: "Campus Cleanup",
		date: "2024-10-27",
		dateSource: "event",
		category: "Socials & Community",
		description:
			"A campus cleanup with Pick Up UBC the weekend before Halloween (costumes encouraged). The group collected 45 pounds of trash: 38 lb non-recyclable and 7 lb recyclable.",
		location: "Main Mall Fountain",
		partners: ["Pick Up UBC"],
		photos: [
			{
				src: "/events/past/campus-cleanup-2024/01.jpg",
				width: 1000,
				height: 939,
				alt: "Volunteers posing with bags of collected trash by the fountain",
			},
			{
				src: "/events/past/campus-cleanup-2024/02.jpg",
				width: 1000,
				height: 942,
				alt: "A gloved hand picking up litter from a path",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/DCZ4XqMS_So/",
			"https://www.instagram.com/p/DBhLGTqS19V/",
		],
	},
	{
		id: "slacklining-2024",
		title: "Balance: Slacklining",
		date: "2024-11-01",
		dateSource: "event",
		category: "Outdoor Adventures",
		description:
			"An afternoon of slacklining with UBC Slacklining and UBC Climbing Club: a chance to try a new skill, meet people and take a break from midterms.",
		location: "Trees across from the Kaiser Building",
		partners: ["UBC Slacklining", "UBC Climbing Club"],
		photos: [
			{
				src: "/events/past/slacklining-2024/01.jpg",
				width: 800,
				height: 1000,
				alt: "A member balancing on a slackline among autumn leaves",
			},
			{
				src: "/events/past/slacklining-2024/02.jpg",
				width: 800,
				height: 1000,
				alt: "A slackline strung between two trees",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/DCNnp8mS_r5/",
			"https://www.instagram.com/p/DBua3WFyszd/",
		],
	},
	{
		id: "comedy-night-2024",
		title: "Comedy Night",
		date: "2024-11-06",
		dateSource: "event",
		category: "Socials & Community",
		description:
			"A comedy night with the UBC Comedy Club: a stand-up workshop followed by an open mic.",
		location: "IKB 155",
		partners: ["UBC Comedy Club"],
		photos: [
			{
				src: "/events/past/comedy-night-2024/01.jpg",
				width: 1000,
				height: 750,
				alt: "Comedy Night attendees posing together",
			},
			{
				src: "/events/past/comedy-night-2024/02.jpg",
				width: 1000,
				height: 750,
				alt: "A performer on stage under a spotlight",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/DCgK4kgx0Si/",
			"https://www.instagram.com/p/DB79jVfRFqi/",
		],
	},
	{
		id: "meditation-session-2024",
		title: "Meditation Session",
		date: "2024-11-07",
		dateSource: "event",
		category: "Discussions & Wellness",
		description:
			"The year's first meditation session, co-hosted with UBC Meditation Community: a chance to clear your mind, focus on your breath and ground yourself in the present.",
		location: "Nest 2508",
		partners: ["UBC Meditation Community"],
		photos: [
			{
				src: "/events/past/meditation-session-2024/01.jpg",
				width: 590,
				height: 737,
				alt: "Participants posing in front of the MMHC banner",
			},
			{
				src: "/events/past/meditation-session-2024/02.jpg",
				width: 800,
				height: 1000,
				alt: "Participants meditating in a dimly lit room",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/DCuIVFbxR-B/",
			"https://www.instagram.com/p/DB9zvZpSwo8/",
		],
	},
	{
		id: "hot-chocolate-sale-2024",
		title: "Hot Chocolate Sale",
		date: "2024-11-20",
		dateSource: "event",
		category: "Socials & Community",
		description:
			"A hot chocolate sale outside the Nest to support the club, with execs around to chat.",
		location: "Outside the AMS Nest",
		photos: [
			{
				src: "/events/past/hot-chocolate-sale-2024/01.jpg",
				width: 720,
				height: 900,
				alt: "Two execs holding hot chocolate signs",
			},
			{
				src: "/events/past/hot-chocolate-sale-2024/02.jpg",
				width: 800,
				height: 1000,
				alt: "Execs at the hot chocolate table outside the Nest",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/DDA4EEGyDOA/",
			"https://www.instagram.com/p/DCkvkqWynab/",
			"https://www.instagram.com/p/DDkJqKSSaDC/",
		],
	},
	{
		id: "muay-thai-nov-2024",
		title: "Muay Thai with UBC Muaythai Club",
		date: "2024-11-22",
		dateSource: "event",
		category: "Sports & Fitness",
		description:
			"Another free Muay Thai session with the UBC Muaythai Club to knock out some midterm stress, with a pair of boxing gloves given away.",
		location: "Nest Great Hall North",
		partners: ["UBC Muaythai Club"],
		photos: [
			{
				src: "/events/past/muay-thai-nov-2024/01.jpg",
				width: 563,
				height: 1000,
				alt: "Participants training in the Great Hall",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/DDyXef6yytr/",
			"https://www.instagram.com/p/DCiH8bSyAmV/",
		],
		reel: {
			shortcode: "DDyXef6yytr",
			poster: "/events/past/muay-thai-nov-2024/01.jpg",
		},
	},
	{
		id: "good-will-hunting-screening-2024",
		title: "Movie Night: Good Will Hunting",
		date: "2024-11-27",
		dateSource: "event",
		category: "Socials & Community",
		description:
			"A screening of Good Will Hunting before finals, free for MMHC and Film Society members and $5 for everyone else, with donations supporting the club.",
		location: "The Norm Theatre",
		photos: [
			{
				src: "/events/past/good-will-hunting-screening-2024/01.jpg",
				width: 1000,
				height: 1000,
				alt: "Good Will Hunting on the big screen at The Norm Theatre",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/DDLWTpWSQIt/",
			"https://www.instagram.com/p/DCujlx0TFDF/",
		],
	},
	{
		id: "christmas-party-2024",
		title: "Christmas Party 2024",
		date: "2024-12-03",
		dateSource: "event",
		category: "Socials & Community",
		description:
			"The club's Christmas party after the last discussion of the term, with a white elephant gift exchange, cookies and hot chocolate.",
		photos: [
			{
				src: "/events/past/christmas-party-2024/01.jpg",
				width: 1000,
				height: 560,
				alt: "Members posing together at the Christmas party",
			},
			{
				src: "/events/past/christmas-party-2024/02.jpg",
				width: 1000,
				height: 561,
				alt: "Members laughing during the gift exchange",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/DD-d7_USHVJ/",
			"https://www.instagram.com/p/DDEG3T4RdQV/",
		],
	},
	{
		id: "discussions-winter-2025",
		title: "Themed discussions and journaling (Winter 2025)",
		date: "2025-01-14",
		endDate: "2025-03-31",
		dateSource: "event",
		category: "Discussions & Wellness",
		description:
			"Tuesday discussions at IKB 185 through the winter term, on becoming a better man, overthinking, relationships, Marcus Aurelius and Epictetus, and earning your dopamine (followed by a game of hide-and-seek in IKB), with two journaling sessions along the way.",
		location: "IKB 185",
		photos: [
			{
				src: "/events/past/discussions-winter-2025/01.jpg",
				width: 1000,
				height: 751,
				alt: "Attendees posing in front of the Master Yourself slide",
			},
			{
				src: "/events/past/discussions-winter-2025/02.jpg",
				width: 1000,
				height: 753,
				alt: "Group photo at the Learn to Be Yourself discussion",
			},
			{
				src: "/events/past/discussions-winter-2025/03.jpg",
				width: 626,
				height: 626,
				alt: "Members holding up their journals after a journaling session",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/DE-RV3zvHu2/",
			"https://www.instagram.com/p/DFQZM5RPfS1/",
			"https://www.instagram.com/p/DFtfNswy0o-/",
			"https://www.instagram.com/p/DGWWOz2R9M3/",
			"https://www.instagram.com/p/DGoldtgRMMs/",
			"https://www.instagram.com/p/DG6O9WGyPZJ/",
			"https://www.instagram.com/p/DHMiWp3Sl13/",
			"https://www.instagram.com/p/DHjpej6STVp/",
			"https://www.instagram.com/p/DHuHBQNxbHI/",
			"https://www.instagram.com/p/DHw1WtwShF0/",
		],
		sessions: [
			{
				date: "2025-01-14",
				title: "Open Up: Becoming a Better Man",
				instagramUrl: "https://www.instagram.com/p/DE-RV3zvHu2/",
			},
			{
				date: "2025-01-21",
				title: "Learn to Be Yourself",
				instagramUrl: "https://www.instagram.com/p/DFQZM5RPfS1/",
			},
			{
				date: "2025-01-28",
				title: "How to Stop Overthinking",
				instagramUrl: "https://www.instagram.com/p/DFtfNswy0o-/",
			},
			{
				date: "2025-02-11",
				title: "Journaling session",
				instagramUrl: "https://www.instagram.com/p/DGWWOz2R9M3/",
			},
			{
				date: "2025-02-25",
				title: "Navigating Relationships",
				instagramUrl: "https://www.instagram.com/p/DGoldtgRMMs/",
			},
			{
				date: "2025-03-04",
				title: "Meditations: How to Master Yourself",
				instagramUrl: "https://www.instagram.com/p/DG6O9WGyPZJ/",
			},
			{
				date: "2025-03-11",
				title: "How to Earn Your Dopamine, then IKB hide-and-seek",
				instagramUrl: "https://www.instagram.com/p/DHMiWp3Sl13/",
			},
			{
				date: "2025-03-18",
				title: "Journaling: The Canvas of the Soul",
				instagramUrl: "https://www.instagram.com/p/DHjpej6STVp/",
			},
			{
				date: "2025-03-25",
				title: "Epictetus: Stoicism in Action",
				instagramUrl: "https://www.instagram.com/p/DHuHBQNxbHI/",
			},
			{
				date: "2025-03-31",
				title: "The Power of Reflection",
				instagramUrl: "https://www.instagram.com/p/DHw1WtwShF0/",
			},
		],
	},
	{
		id: "grit-challenges-winter-2025",
		title: "Grit challenges (Winter 2025)",
		date: "2025-01-09",
		endDate: "2025-03-27",
		dateSource: "event",
		category: "Outdoor Adventures",
		description:
			"Thursday grit challenges all term, starting with a sunset cold plunge at the top of the Wreck Beach stairs and including morning runs and a sauna session. The club calendar lists the final one as a sunset plunge and bonfire.",
		location: "Wreck Beach",
		photos: [
			{
				src: "/events/past/grit-challenges-winter-2025/01.jpg",
				width: 662,
				height: 827,
				alt: "Members lined up on Wreck Beach after the year's first cold plunge",
			},
			{
				src: "/events/past/grit-challenges-winter-2025/02.jpg",
				width: 1000,
				height: 801,
				alt: "Members arm in arm on the beach after the final cold plunge",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/DFB4r88vQBV/",
			"https://www.instagram.com/p/DEbBkcgSjQJ/",
			"https://www.instagram.com/p/DFRd7P2Plfe/",
			"https://www.instagram.com/p/DHO8-ZfywVe/",
			"https://www.instagram.com/p/DHhIFRjyDtg/",
			"https://www.instagram.com/p/DHzJuQsxVmS/",
			"https://www.instagram.com/p/DGwub8QMKg9/",
		],
		reel: {
			shortcode: "DGwub8QMKg9",
			poster: "/events/past/grit-challenges-winter-2025/video-poster.jpg",
		},
	},
	{
		id: "improv-workshop-2025",
		title: "Improv Workshop",
		date: "2025-02-10",
		dateSource: "event",
		category: "Discussions & Wellness",
		description:
			"A free improv workshop with UBC Improv to build confidence, get out of your comfort zone and make new friends.",
		location: "Irving K. Barber Learning Centre",
		partners: ["UBC Improv"],
		photos: [
			{
				src: "/events/past/improv-workshop-2025/01.jpg",
				width: 801,
				height: 1000,
				alt: "Workshop participants posing in front of the Improv Workshop slide",
			},
			{
				src: "/events/past/improv-workshop-2025/02.jpg",
				width: 800,
				height: 1000,
				alt: "Participants acting out an improv scene",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/DGRW1jNy5FO/",
			"https://www.instagram.com/p/DFyljnly60B/",
		],
	},
	{
		id: "public-speaking-workshop-2025",
		title: "Public Speaking Workshop",
		date: "2025-02-24",
		dateSource: "event",
		category: "Discussions & Wellness",
		description:
			"A free public speaking workshop with the UBC Public Speaking Club, practising on-the-spot answers to table topics.",
		partners: ["UBC Public Speaking Club"],
		photos: [
			{
				src: "/events/past/public-speaking-workshop-2025/01.jpg",
				width: 825,
				height: 1000,
				alt: "A member answering a table topic in front of the room",
			},
			{
				src: "/events/past/public-speaking-workshop-2025/02.jpg",
				width: 825,
				height: 1000,
				alt: "A speaker presenting next to a projected prompt",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/DGjmLCyu38H/",
			"https://www.instagram.com/p/DGXGfHdRCmm/",
		],
	},
	{
		id: "sus-mental-health-fair-2025",
		title: "SUS Mental Health Fair",
		date: "2025-02-27",
		dateSource: "post",
		category: "Socials & Community",
		description:
			"At the Science Undergraduate Society's mental health fair, the MMHC booth bridged physical and mental health: 10 push-ups earned you a free journal.",
		location: "AMS Student Nest",
		partners: ["Science Undergraduate Society"],
		photos: [
			{
				src: "/events/past/sus-mental-health-fair-2025/01.jpg",
				width: 801,
				height: 1000,
				alt: "Execs holding journals at the MMHC booth",
			},
			{
				src: "/events/past/sus-mental-health-fair-2025/02.jpg",
				width: 800,
				height: 1000,
				alt: "A student doing push-ups next to the MMHC banner",
			},
		],
		instagramUrls: ["https://www.instagram.com/p/DGmBQ68xIqj/"],
	},
	{
		id: "valentines-rose-handout-2025",
		title: "Valentine's Day Rose Handout",
		date: "2025-02-14",
		dateSource: "event",
		category: "Socials & Community",
		description:
			"MMHC handed out roses on campus on Valentine's Day as a reminder to show love to the people who matter to you.",
		photos: [
			{
				src: "/events/past/valentines-rose-handout-2025/01.jpg",
				width: 562,
				height: 1000,
				alt: "Two execs holding roses during the MMHC Rose Handout",
			},
		],
		instagramUrls: ["https://www.instagram.com/p/DGe40mnODP8/"],
		reel: {
			shortcode: "DGe40mnODP8",
			poster: "/events/past/valentines-rose-handout-2025/01.jpg",
		},
	},
	{
		id: "coffee-run-2025",
		title: "Coffee Run",
		date: "2025-03-08",
		dateSource: "event",
		category: "Sports & Fitness",
		description:
			"A Saturday 5 km run at beginner and intermediate paces, starting at the fountain and finishing at Loafe Café for a coffee on the club. Plenty of people came out despite the rain.",
		location: "Martha Piper Plaza (the fountain)",
		partners: ["UBC Running Club"],
		photos: [
			{
				src: "/events/past/coffee-run-2025/01.jpg",
				width: 1000,
				height: 816,
				alt: "Runners sitting around a café table with coffee after the run",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/DHHfB1lyaXn/",
			"https://www.instagram.com/p/DGt8cPSygMd/",
		],
	},
	{
		id: "boxing-2025",
		title: "Boxing with UBC Boxing Club",
		date: "2025-03-13",
		dateSource: "event",
		category: "Sports & Fitness",
		description:
			"A free boxing session led by the UBC Boxing Club, who pushed everyone hard. Boxing gloves were given away at the end.",
		location: "The Nest",
		partners: ["UBC Boxing Club"],
		photos: [
			{
				src: "/events/past/boxing-2025/01.jpg",
				width: 1000,
				height: 1000,
				alt: "Boxing session participants posing with the MMHC banner",
			},
			{
				src: "/events/past/boxing-2025/02.jpg",
				width: 1000,
				height: 1000,
				alt: "Participants practising in the boxing session",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/DHReFdaSlRN/",
			"https://www.instagram.com/p/DG_3l1-P0Li/",
		],
	},
	{
		id: "agape-volunteering-winter-2025",
		title: "Volunteering with UBC Agapé Outreach (Winter 2025)",
		date: "2025-03-15",
		dateSource: "event",
		category: "Socials & Community",
		description:
			"Two volunteering days with UBC Agapé Outreach this term, in February and on March 15, offering food to the unhoused community in Vancouver.",
		location: "Downtown Eastside, Vancouver",
		partners: ["UBC Agapé Outreach"],
		photos: [
			{
				src: "/events/past/agape-volunteering-winter-2025/01.jpg",
				width: 600,
				height: 750,
				alt: "Volunteers holding plates of food with big smiles",
			},
			{
				src: "/events/past/agape-volunteering-winter-2025/02.jpg",
				width: 600,
				height: 750,
				alt: "A volunteer serving hot drinks",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/DHZQLPYSxeu/",
			"https://www.instagram.com/p/DGRkpwixooW/",
			"https://www.instagram.com/p/DHCOnJXSOby/",
			"https://www.instagram.com/p/DFVlIeTSYvs/",
		],
		reel: {
			shortcode: "DGRkpwixooW",
			poster: "/events/past/agape-volunteering-winter-2025/video-poster.jpg",
		},
	},
	{
		id: "storm-the-wall-2025",
		title: "Storm The Wall 2025",
		date: "2025-03-28",
		dateSource: "post",
		category: "Sports & Fitness",
		description:
			"An MMHC team took on Storm The Wall, UBC's relay race that finishes with scaling a wall.",
		photos: [
			{
				src: "/events/past/storm-the-wall-2025/01.jpg",
				width: 1000,
				height: 878,
				alt: "The MMHC team sitting on top of the wall",
			},
			{
				src: "/events/past/storm-the-wall-2025/02.jpg",
				width: 720,
				height: 634,
				alt: "Teammates climbing the wall",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/DHzJtjDRCS5/",
			"https://www.instagram.com/p/DH2JWe6O6DG/",
		],
		reel: {
			shortcode: "DH2JWe6O6DG",
			poster: "/events/past/storm-the-wall-2025/video-poster.jpg",
		},
	},
	{
		id: "end-of-year-party-2025",
		title: "End of Year Party 2025",
		date: "2025-03-31",
		dateSource: "event",
		category: "Socials & Community",
		description:
			"An end-of-year party straight after the last discussion of the term, with games, prizes and pizza. The club honoured the 2024–25 executives and welcomed the incoming exec team.",
		location: "Irving K. Barber Learning Centre",
		photos: [
			{
				src: "/events/past/end-of-year-party-2025/01.jpg",
				width: 1000,
				height: 795,
				alt: "Execs lined up at the front of the room at the party",
			},
			{
				src: "/events/past/end-of-year-party-2025/02.jpg",
				width: 1000,
				height: 796,
				alt: "Two members arm wrestling while others watch",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/DIe7LmVuA0O/",
			"https://www.instagram.com/p/DHw4YvIyTld/",
			"https://www.instagram.com/p/DIpVRf-xahW/",
		],
		reel: {
			shortcode: "DIpVRf-xahW",
			poster: "/events/past/end-of-year-party-2025/video-poster.jpg",
		},
	},
	{
		id: "summer-runs-2025",
		title: "Summer runs 2025",
		date: "2025-06-10",
		endDate: "2025-08-31",
		dateSource: "post",
		category: "Sports & Fitness",
		description:
			"MMHC's first summer events: runs every Tuesday and Thursday at 8 a.m. from the top of the Wreck Beach stairs, including a scenic run along Spanish Banks and homemade protein bars after a tough one.",
		location: "Wreck Beach (top of the stairs)",
		photos: [
			{
				src: "/events/past/summer-runs-2025/01.jpg",
				width: 750,
				height: 1000,
				alt: "Runners posing on a forest trail after the first summer run",
			},
			{
				src: "/events/past/summer-runs-2025/02.jpg",
				width: 1000,
				height: 750,
				alt: "Runners on the beach at Spanish Banks with a dog",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/DKvo18wRplc/",
			"https://www.instagram.com/p/DKni-aISaxa/",
			"https://www.instagram.com/p/DLGgaE9SQF3/",
			"https://www.instagram.com/p/DLWIfJVv-37/",
			"https://www.instagram.com/p/DOjHlDjkYM-/",
		],
		reel: {
			shortcode: "DOjHlDjkYM-",
			poster: "/events/past/summer-runs-2025/video-poster.jpg",
		},
	},
	{
		id: "agape-volunteering-jul-2025",
		title: "Volunteering at Guru Nanak's Free Kitchen",
		date: "2025-07-12",
		dateSource: "event",
		category: "Socials & Community",
		description:
			"A summer volunteering day with UBC Agapé Outreach and Guru Nanak's Free Kitchen, serving food to people in need.",
		location: "401 Main Street, Vancouver",
		partners: ["UBC Agapé Outreach", "Guru Nanak's Free Kitchen"],
		photos: [
			{
				src: "/events/past/agape-volunteering-jul-2025/01.jpg",
				width: 1000,
				height: 954,
				alt: "Volunteers lined up on the sidewalk outside the kitchen",
			},
			{
				src: "/events/past/agape-volunteering-jul-2025/02.jpg",
				width: 1000,
				height: 954,
				alt: "Volunteers serving food under the Guru Nanak's Free Kitchen tent",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/DMGnwWyhA8S/",
			"https://www.instagram.com/p/DL5f-NESZBp/",
		],
	},
	{
		id: "beach-volleyball-summer-2025",
		title: "Beach volleyball (Summer 2025)",
		date: "2025-07-18",
		endDate: "2025-09-12",
		dateSource: "event",
		category: "Sports & Fitness",
		description:
			"Summer beach volleyball: the club brought the nets, snacks and drinks. The last sessions of the summer were run with the UBC Volleyball Club at Spanish Banks West.",
		location: "Jericho Beach and Spanish Banks",
		photos: [
			{
				src: "/events/past/beach-volleyball-summer-2025/01.jpg",
				width: 563,
				height: 1000,
				alt: "Cover of the MMHC beach volleyball video",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/DM1Cu2LBQ3_/",
			"https://www.instagram.com/p/DMJW3MMy110/",
			"https://www.instagram.com/p/DOaRDNxjlKX/",
		],
		reel: {
			shortcode: "DM1Cu2LBQ3_",
			poster: "/events/past/beach-volleyball-summer-2025/01.jpg",
		},
		sessions: [
			{
				date: "2025-07-18",
				title: "Jericho Beach",
				instagramUrl: "https://www.instagram.com/p/DMJW3MMy110/",
			},
			{
				date: "2025-08-01",
				title: "Spanish Banks",
				instagramUrl: "https://www.instagram.com/p/DM1Cu2LBQ3_/",
			},
			{
				date: "2025-09-12",
				title: "Final session with UBC Volleyball Club, Spanish Banks West",
				instagramUrl: "https://www.instagram.com/p/DOaRDNxjlKX/",
			},
		],
	},
	{
		id: "grouse-grind-2025",
		title: "Grouse Grind",
		date: "2025-07-27",
		dateSource: "event",
		category: "Outdoor Adventures",
		description: "A summer hike up the Grouse Grind, meeting at the trailhead at 10:30 a.m.",
		location: "Grouse Grind Trail",
		photos: [
			{
				src: "/events/past/grouse-grind-2025/01.jpg",
				width: 562,
				height: 1000,
				alt: "A hiker holding a Grouse Grind sign on the trail",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/DNKWwa4OEq_/",
			"https://www.instagram.com/p/DMbwaMQxN8S/",
		],
		reel: {
			shortcode: "DNKWwa4OEq_",
			poster: "/events/past/grouse-grind-2025/01.jpg",
		},
	},
	{
		id: "cabin-lake-hike-2025",
		title: "Cabin Lake Hike",
		date: "2025-08-31",
		dateSource: "event",
		category: "Outdoor Adventures",
		description: "A late-summer hike to Cabin Lake on Cypress Mountain.",
		location: "Cypress Mountain",
		photos: [
			{
				src: "/events/past/cabin-lake-hike-2025/01.jpg",
				width: 562,
				height: 1000,
				alt: "Hikers climbing a rocky trail on Cypress Mountain",
			},
		],
		instagramUrls: ["https://www.instagram.com/p/DOSD8erkZy7/"],
		reel: {
			shortcode: "DOSD8erkZy7",
			poster: "/events/past/cabin-lake-hike-2025/01.jpg",
		},
	},
	{
		id: "camping-trip-2025",
		title: "Camping Trip 2025",
		date: "2025-09-27",
		dateSource: "event",
		category: "Outdoor Adventures",
		description:
			"MMHC's first-ever camping trip, with registration through a form that laid out the weekend's activities.",
		location: "Near Squamish, BC",
		photos: [
			{
				src: "/events/past/camping-trip-2025/01.jpg",
				width: 562,
				height: 1000,
				alt: "A campfire at night",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/DP9K56YkdkK/",
			"https://www.instagram.com/p/DONfpmajiZc/",
		],
		reel: {
			shortcode: "DP9K56YkdkK",
			poster: "/events/past/camping-trip-2025/01.jpg",
		},
	},
	{
		id: "weekly-runs-fall-2025",
		title: "Morning runs (Fall 2025)",
		date: "2025-09-04",
		dateSource: "event",
		category: "Sports & Fitness",
		description:
			"Runs every Tuesday and Thursday at 7 a.m. from the UBC Sign: 5 to 10 km at any pace, as long as you push yourself.",
		location: "UBC Sign",
		photos: [
			{
				src: "/events/past/weekly-runs-fall-2025/01.jpg",
				width: 1000,
				height: 1000,
				alt: "A runner on a trail in the MMHC Runs Recap",
			},
			{
				src: "/events/past/weekly-runs-fall-2025/02.jpg",
				width: 1000,
				height: 1000,
				alt: "Runners meeting at the UBC Sign on September 18",
			},
		],
		instagramUrls: ["https://www.instagram.com/p/DO64JcWEllw/"],
	},
	{
		id: "discussions-fall-2025",
		title: "Discussions and journaling (Fall 2025)",
		date: "2025-09-08",
		endDate: "2025-12-15",
		dateSource: "event",
		category: "Discussions & Wellness",
		description:
			"Monday discussions at IKB 185 on discipline, regret, stress, overthinking, purpose and authenticity, plus a sleep discussion with UBC Meditation Community, journaling and impromptu speaking with the UBC Public Speaking Club, and a journaling and games night before finals.",
		location: "IKB 185",
		photos: [
			{
				src: "/events/past/discussions-fall-2025/01.jpg",
				width: 720,
				height: 900,
				alt: "Recap slide from the Developing Discipline discussion with photos and prompts",
			},
			{
				src: "/events/past/discussions-fall-2025/02.jpg",
				width: 800,
				height: 1000,
				alt: "Recap slide from the Purpose and Meaning discussion",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/DTcBQSEjod3/",
			"https://www.instagram.com/p/DOSPR5qDsAo/",
			"https://www.instagram.com/p/DOm9bgtDqIy/",
			"https://www.instagram.com/p/DO4fpNYjyYy/",
			"https://www.instagram.com/p/DPK0fVhCQe9/",
			"https://www.instagram.com/p/DQAxL7ej5mh/",
			"https://www.instagram.com/p/DQPzn2jkmdA/",
			"https://www.instagram.com/p/DQkYVcNkhxw/",
			"https://www.instagram.com/p/DRIf1BTEq7S/",
			"https://www.instagram.com/p/DRbCNdfEdbI/",
			"https://www.instagram.com/p/DSOPJGaEkO9/",
		],
		sessions: [
			{
				date: "2025-09-08",
				title: "Open Up: first of the year (IKB 185)",
				instagramUrl: "https://www.instagram.com/p/DOSPR5qDsAo/",
			},
			{
				date: "2025-09-15",
				title: "Developing Discipline",
				instagramUrl: "https://www.instagram.com/p/DOm9bgtDqIy/",
			},
			{
				date: "2025-09-22",
				title: "The Weight of Regret",
				instagramUrl: "https://www.instagram.com/p/DO4fpNYjyYy/",
			},
			{
				date: "2025-09-29",
				title: "Unpacking Stress",
				instagramUrl: "https://www.instagram.com/p/DPK0fVhCQe9/",
			},
			{
				date: "2025-10-20",
				title: "How to Conquer Overthinking",
				instagramUrl: "https://www.instagram.com/p/DQAxL7ej5mh/",
			},
			{
				date: "2025-10-27",
				title: "Mindful eating meditation and a discussion on sleep, with UBC Meditation Community",
				instagramUrl: "https://www.instagram.com/p/DQPzn2jkmdA/",
			},
			{
				date: "2025-11-03",
				title: "Journaling and impromptu speaking, with UBC Public Speaking Club",
				instagramUrl: "https://www.instagram.com/p/DQkYVcNkhxw/",
			},
			{
				date: "2025-11-17",
				title: "Finding Purpose and Meaning",
				instagramUrl: "https://www.instagram.com/p/DRIf1BTEq7S/",
			},
			{
				date: "2025-11-24",
				title: "Being Authentic",
				instagramUrl: "https://www.instagram.com/p/DRbCNdfEdbI/",
			},
			{
				date: "2025-12-15",
				title: "End-of-term social: journaling and games",
				instagramUrl: "https://www.instagram.com/p/DSOPJGaEkO9/",
			},
		],
	},
	{
		id: "group-work-and-study-sessions-2025-26",
		title: "Group work and study sessions (2025–26)",
		date: "2025-09-07",
		endDate: "2026-03-04",
		dateSource: "post",
		category: "Study & Academic Support",
		description:
			"A weekly block to get work done together: Tuesday group work sessions at 6 p.m. in IKB 185 in the fall, and Thursday study sessions from 5:30 to 9 p.m. in IKB 155 in the winter term. Coursework and personal projects both welcome.",
		photos: [
			{
				src: "/events/past/group-work-and-study-sessions-2025-26/01.jpg",
				width: 1000,
				height: 1000,
				alt: "Poster for weekly Group Work Sessions in IKB 185",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/DOUGP5YklHJ/",
			"https://www.instagram.com/p/DVe8idgj76N/",
		],
		reel: {
			shortcode: "DVe8idgj76N",
			poster: "/events/past/group-work-and-study-sessions-2025-26/video-poster.jpg",
		},
	},
	{
		id: "intro-to-muay-thai-2025",
		title: "Intro to Muay Thai",
		date: "2025-10-10",
		dateSource: "event",
		category: "Sports & Fitness",
		description:
			"An intro Muay Thai event with UBC Muay Thai, learning the basics from the club's coaches.",
		location: "Great Hall South, AMS Nest",
		partners: ["UBC Muay Thai"],
		photos: [
			{
				src: "/events/past/intro-to-muay-thai-2025/01.jpg",
				width: 800,
				height: 1000,
				alt: "Muay Thai recap graphic with a group photo of participants",
			},
			{
				src: "/events/past/intro-to-muay-thai-2025/02.jpg",
				width: 800,
				height: 1000,
				alt: "Collage of participants practising strikes on blue mats",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/DP5UX-FDszo/",
			"https://www.instagram.com/p/DPg7YeYkXUW/",
		],
	},
	{
		id: "mental-reset-day-2025",
		title: "Mental Reset Day",
		date: "2025-10-19",
		dateSource: "event",
		category: "Sports & Fitness",
		description:
			"A Sunday reset before midterms built around a morning run, a cold plunge and a sauna session, with registration through a form.",
		photos: [
			{
				src: "/events/past/mental-reset-day-2025/01.jpg",
				width: 1000,
				height: 1000,
				alt: "Poster for Mental Reset Day on Sunday, October 19",
			},
		],
		instagramUrls: ["https://www.instagram.com/p/DP2SkrMjyD4/"],
	},
	{
		id: "tbirds-hockey-game-2025",
		title: "T-Birds Hockey Game",
		date: "2025-11-21",
		dateSource: "event",
		category: "Socials & Community",
		description:
			"A night out to watch the UBC Thunderbirds play the University of Alberta, taking some time away from the stress of the term.",
		location: "Doug Mitchell Thunderbird Ice Arena",
		photos: [
			{
				src: "/events/past/tbirds-hockey-game-2025/01.jpg",
				width: 800,
				height: 1000,
				alt: "Poster for the UBC vs. UofA hockey game on Friday, November 21",
			},
		],
		instagramUrls: ["https://www.instagram.com/p/DROX3LhkTlA/"],
	},
	{
		id: "discussions-winter-2026",
		title: "Discussions, journaling and book talks (Winter 2026)",
		date: "2026-01-12",
		endDate: "2026-04-06",
		dateSource: "event",
		category: "Discussions & Wellness",
		description:
			"Monday evenings in IKB 155 rotated between discussions (fear of failure, anxiety and freedom, community, how to learn, outgrowing your old self), journaling sessions with stationery and journals provided, and new book talks on The Daily Stoic and The Four Agreements.",
		location: "IKB 155",
		photos: [
			{
				src: "/events/past/discussions-winter-2026/01.jpg",
				width: 800,
				height: 1000,
				alt: "Group photo after the Anxiety and Freedom discussion",
			},
			{
				src: "/events/past/discussions-winter-2026/02.jpg",
				width: 800,
				height: 1000,
				alt: "Members at the first book talk on The Daily Stoic",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/DUpR013kVt4/",
			"https://www.instagram.com/p/DUMoi72CZ2e/",
			"https://www.instagram.com/p/DTY504SD85_/",
			"https://www.instagram.com/p/DTlw_YukobQ/",
			"https://www.instagram.com/p/DT8tvdpEoNw/",
			"https://www.instagram.com/p/DUPDiA5D11_/",
			"https://www.instagram.com/p/DUe-woqDofO/",
			"https://www.instagram.com/p/DVHe8-WEkEX/",
			"https://www.instagram.com/p/DVZXiFxkqn9/",
			"https://www.instagram.com/p/DVpCgvBD9cT/",
			"https://www.instagram.com/p/DV7azBjj8me/",
			"https://www.instagram.com/p/DWzQfu1D8vd/",
			"https://www.instagram.com/p/DT1IAMDkuiR/",
		],
		sessions: [
			{
				date: "2026-01-12",
				title: "Journaling: first session of the year",
				instagramUrl: "https://www.instagram.com/p/DTY504SD85_/",
			},
			{
				date: "2026-01-19",
				title: "Facing the Fear of Failure",
				instagramUrl: "https://www.instagram.com/p/DTlw_YukobQ/",
			},
			{
				date: "2026-01-26",
				title: "Book talk: The Daily Stoic by Ryan Holiday",
				instagramUrl: "https://www.instagram.com/p/DUMoi72CZ2e/",
			},
			{
				date: "2026-02-02",
				title: "Anxiety and Freedom",
				instagramUrl: "https://www.instagram.com/p/DUpR013kVt4/",
			},
			{
				date: "2026-02-09",
				title: "Journaling: solo reflection and group discussion",
				instagramUrl: "https://www.instagram.com/p/DUe-woqDofO/",
			},
			{
				date: "2026-02-23",
				title: "Book talk: The Four Agreements",
				instagramUrl: "https://www.instagram.com/p/DVHe8-WEkEX/",
			},
			{
				date: "2026-03-02",
				title: "The Importance of Community",
				instagramUrl: "https://www.instagram.com/p/DVZXiFxkqn9/",
			},
			{
				date: "2026-03-09",
				title: "Journaling: future planning and auditing",
				instagramUrl: "https://www.instagram.com/p/DVpCgvBD9cT/",
			},
			{
				date: "2026-03-16",
				title: "How to Learn",
				instagramUrl: "https://www.instagram.com/p/DV7azBjj8me/",
			},
			{
				date: "2026-04-06",
				title: "Outgrowing Your Old Self",
				instagramUrl: "https://www.instagram.com/p/DWzQfu1D8vd/",
			},
		],
	},
	{
		id: "bjj-training-session-2026",
		title: "BJJ Training Session and Social",
		date: "2026-01-29",
		dateSource: "event",
		category: "Sports & Fitness",
		description:
			"A no-gi open mat and social with the UBC BJJ Club, no experience required. The two clubs also filmed a pair of reels answering the question, What's your go-to mental health strategy?",
		location: "Nest 2311",
		partners: ["UBC BJJ Club"],
		photos: [
			{
				src: "/events/past/bjj-training-session-2026/01.jpg",
				width: 563,
				height: 1000,
				alt: "Participants grappling on mats at the BJJ collab",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/DVnEL9ejq3P/",
			"https://www.instagram.com/p/DUCVjkwCTy9/",
			"https://www.instagram.com/p/DU2EWBTEcWU/",
			"https://www.instagram.com/p/DU9rGHJkR0n/",
		],
		reel: {
			shortcode: "DVnEL9ejq3P",
			poster: "/events/past/bjj-training-session-2026/01.jpg",
		},
	},
	{
		id: "boxing-mental-health-workshop-2026",
		title: "Boxing and Mental Health Workshop",
		date: "2026-02-24",
		dateSource: "event",
		category: "Sports & Fitness",
		description:
			"A short lesson on why exercise matters for mental health, followed by a boxing class with the UBC Boxing Club. Friends were welcome to come and try it out.",
		location: "Nest 2306",
		partners: ["UBC Boxing Club"],
		photos: [
			{
				src: "/events/past/boxing-mental-health-workshop-2026/01.jpg",
				width: 800,
				height: 1000,
				alt: "Poster for the Boxing and Mental Health Workshop on February 24",
			},
		],
		instagramUrls: ["https://www.instagram.com/p/DU_ns4QEmx_/"],
	},
	{
		id: "calisthenics-mental-health-workshop-2026",
		title: "Calisthenics and Mental Health Workshop",
		date: "2026-03-18",
		dateSource: "event",
		category: "Sports & Fitness",
		description:
			"A relaxed, structured group workout and social with the UBC Calisthenics Club, learning to train strength, endurance, flexibility and mobility with just your bodyweight. No experience required.",
		location: "Nest 2504",
		partners: ["UBC Calisthenics Club"],
		photos: [
			{
				src: "/events/past/calisthenics-mental-health-workshop-2026/01.jpg",
				width: 800,
				height: 1000,
				alt: "Poster for the Calisthenics and Mental Health Workshop on March 18",
			},
		],
		instagramUrls: ["https://www.instagram.com/p/DVzS40qD3Xg/"],
	},
	{
		id: "annual-general-meeting-2026",
		title: "Annual General Meeting 2026",
		date: "2026-03-30",
		dateSource: "event",
		category: "Socials & Community",
		description:
			"The AGM to close out the semester: electing the next MMHC executives, celebrating the year's accomplishments, and food for everyone.",
		location: "IKB 155",
		photos: [
			{
				src: "/events/past/annual-general-meeting-2026/01.jpg",
				width: 800,
				height: 1000,
				alt: "Poster for the Annual General Meeting on March 30 in IKB 155",
			},
		],
		instagramUrls: ["https://www.instagram.com/p/DWcM3tnEpOH/"],
	},
	{
		id: "film-society-screenings-2026",
		title: "Double Feature with UBC Film Society",
		date: "2026-04-02",
		dateSource: "event",
		category: "Socials & Community",
		description:
			"Two screenings to wind down before finals: Manchester by the Sea at 6 p.m. and The Pursuit of Happyness at 8 p.m.",
		location: "LIFE 130",
		partners: ["UBC Film Society"],
		photos: [
			{
				src: "/events/past/film-society-screenings-2026/01.jpg",
				width: 800,
				height: 1000,
				alt: "Poster for the Film Society and MMHC double screening on April 2",
			},
		],
		instagramUrls: ["https://www.instagram.com/p/DWesJimDxtN/"],
	},
	{
		id: "journaling-and-sound-bath-2026",
		title: "Journaling and Sound Bath",
		date: "2026-04-09",
		dateSource: "event",
		category: "Discussions & Wellness",
		description:
			"A free, calming evening of tea and journaling followed by a sound bathing session with a guest instructor and time to reflect, run with UBC Meditation Community and UBC Mental Health Awareness Club. All genders were welcome.",
		location: "IKB 155",
		partners: ["UBC Meditation Community", "UBC Mental Health Awareness Club"],
		photos: [
			{
				src: "/events/past/journaling-and-sound-bath-2026/01.jpg",
				width: 800,
				height: 1000,
				alt: "Poster for the Journaling and Sound Bath event on April 9",
			},
		],
		instagramUrls: ["https://www.instagram.com/p/DWz9O6mlOwz/"],
	},
	{
		id: "krispy-kreme-fundraiser-2026",
		title: "Krispy Kreme Fundraiser",
		date: "2026-09-28",
		dateSource: "event",
		category: "Socials & Community",
		description:
			"A Krispy Kreme fundraiser with U&Me in front of the Nest. Proceeds went to mental health initiatives at UBC and to post-secondary mentorship for high school students.",
		location: "In front of the AMS Nest",
		partners: ["U&Me"],
		photos: [
			{
				src: "/events/past/krispy-kreme-fundraiser-2026/01.jpg",
				width: 800,
				height: 1000,
				alt: "Poster for the Krispy Kreme Fundraiser on September 28, 2026",
			},
		],
		instagramUrls: ["https://www.instagram.com/p/DdwjBv8mq1G/"],
	},
	{
		id: "icebreaker-social-2026",
		title: "Icebreaker Social 2026–27",
		date: "2026-10-14",
		dateSource: "event",
		category: "Socials & Community",
		description:
			"The official icebreaker for the 2026–27 year, open to new and returning members: a chance to meet people and gain some confidence.",
		location: "SCRF 209",
		photos: [
			{
				src: "/events/past/icebreaker-social-2026/01.jpg",
				width: 902,
				height: 1000,
				alt: "Poster for the Icebreaker and Social on Wednesday, October 14",
			},
		],
		instagramUrls: ["https://www.instagram.com/p/Dec_1qpPk-f/"],
	},
	{
		id: "calisthenics-collab-oct-2026",
		title: "MMHC × UBC Calisthenics Club",
		date: "2026-10-20",
		dateSource: "event",
		category: "Sports & Fitness",
		description:
			"MMHC's first club collaboration of 2026–27: an afternoon with the UBC Calisthenics Club on managing physical and mental health during midterm season, talking about mental health and working out together.",
		location: "Bukhman Lounge",
		partners: ["UBC Calisthenics Club"],
		photos: [
			{
				src: "/events/past/calisthenics-collab-oct-2026/01.jpg",
				width: 750,
				height: 1000,
				alt: "Members trying calisthenics moves in Bukhman Lounge",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/Dfp5KXJBaF0/",
			"https://www.instagram.com/p/Dedixgbm3vk/",
		],
		reel: {
			shortcode: "Dfp5KXJBaF0",
			poster: "/events/past/calisthenics-collab-oct-2026/video-poster.jpg",
		},
	},
	{
		id: "discussions-fall-2026",
		title: "Discussions (Fall 2026)",
		date: "2026-10-21",
		endDate: "2026-11-25",
		dateSource: "event",
		category: "Discussions & Wellness",
		description:
			"Wednesday evening discussions at SCRF 209 for new and returning members, on reimagining change, naming wins and losses, and the role of music in our minds.",
		location: "SCRF 209",
		photos: [
			{
				src: "/events/past/discussions-fall-2026/01.jpg",
				width: 1000,
				height: 1000,
				alt: "Poster for the Reimagining Change discussion",
			},
			{
				src: "/events/past/discussions-fall-2026/02.jpg",
				width: 1000,
				height: 1000,
				alt: "Poster for the Our Mind in Music discussion",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/Dese6DivHka/",
			"https://www.instagram.com/p/DfQlUnPycTP/",
			"https://www.instagram.com/p/DgIjZrvgaJ4/",
		],
		sessions: [
			{
				date: "2026-10-21",
				title: "Reimagining Change",
				instagramUrl: "https://www.instagram.com/p/Dese6DivHka/",
			},
			{
				date: "2026-11-04",
				title: "Naming Wins and Losses",
				instagramUrl: "https://www.instagram.com/p/DfQlUnPycTP/",
			},
			{
				date: "2026-11-25",
				title: "Our Mind in Music",
				instagramUrl: "https://www.instagram.com/p/DgIjZrvgaJ4/",
			},
		],
	},
	{
		id: "deep-work-session-2026",
		title: "Deep Work Session",
		date: "2026-10-28",
		dateSource: "event",
		category: "Study & Academic Support",
		description:
			"A focused study session for catching up on assignments, studying for midterms or getting ahead, alongside others doing the same.",
		location: "SCRF 209",
		photos: [
			{
				src: "/events/past/deep-work-session-2026/01.jpg",
				width: 1000,
				height: 1000,
				alt: "Poster for the Deep Work Session on Wednesday, October 28",
			},
		],
		instagramUrls: ["https://www.instagram.com/p/DfBEeZEPKMy/"],
	},
	{
		id: "pace-and-perspective-2026",
		title: "Pace & Perspective 5K",
		date: "2026-11-14",
		dateSource: "event",
		category: "Sports & Fitness",
		description:
			"The first collaboration between the Mindful Motion running club and MMHC: a 5 km run in the rain to and from Doug Mitchell Thunderbird Sports Centre, then a group discussion reflecting on physical and mental health goals, with drinks from Body Energy Club.",
		location: "Body Energy Club @ UBC",
		partners: ["Mindful Motion"],
		photos: [
			{
				src: "/events/past/pace-and-perspective-2026/01.jpg",
				width: 750,
				height: 1000,
				alt: "Runners from MMHC and Mindful Motion posing by the star sculpture on campus",
			},
		],
		instagramUrls: [
			"https://www.instagram.com/p/Df46bqRBJUO/",
			"https://www.instagram.com/p/DflnsfCB3Zn/",
		],
	},
];

/** All past events from the Instagram archive, newest first. */
export const pastEvents: PastEvent[] = [...events].sort((a, b) => b.date.localeCompare(a.date));

export function getPastEvent(id: string): PastEvent | undefined {
	return pastEvents.find((event) => event.id === id);
}
