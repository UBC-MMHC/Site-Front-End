/**
 * Mental health resources shown on /resources.
 *
 * Every entry was checked against its official source (the `source` URL) on `verifiedOn`.
 * When you update a number, hours or eligibility, re-check the source and bump `verifiedOn`
 * and LAST_VERIFIED. Never add a number or hours from memory.
 */

import { BLOG_POSTS } from "@/app/blog/blogData";

export const LAST_VERIFIED = "2026-12-01";

export type ResourceCategory =
	| "crisis"
	| "urgent-care"
	| "ubc"
	| "off-campus"
	| "mens-health"
	| "peer-support"
	| "reading";

export interface ResourceContact {
	kind: "call" | "text";
	/** How the number is shown, e.g. "9-8-8" or "604-822-3811". */
	label: string;
	/** Digits used in the tel:/sms: link. */
	value: string;
	/** Short qualifier, e.g. "Toll-free" or "6 pm to 7 am". */
	note?: string;
}

export interface Resource {
	id: string;
	name: string;
	category: ResourceCategory;
	description: string;
	/** Who can use it, e.g. "UBC Vancouver students". */
	eligibility?: string;
	hours?: string;
	location?: string;
	contacts?: ResourceContact[];
	/** Official page (external) or an internal path starting with "/". */
	url: string;
	linkLabel?: string;
	/** Page the details were verified against. */
	source: string;
	/** ISO date the details were last checked against `source`. */
	verifiedOn: string;
}

const V = LAST_VERIFIED;

/* ── "Need help now?" box ───────────────────────────────────────────── */

export interface CrisisLine {
	id: string;
	situation: string;
	name: string;
	contacts: ResourceContact[];
	detail: string;
	source: string;
	verifiedOn: string;
}

export const CRISIS_LINES: CrisisLine[] = [
	{
		id: "911",
		situation: "You or someone else is in immediate danger",
		name: "Emergency services",
		contacts: [{ kind: "call", label: "9-1-1", value: "911" }],
		detail: "Or go to the nearest hospital emergency department.",
		source: "https://students.ubc.ca/health/crisis-support-services/",
		verifiedOn: V,
	},
	{
		id: "988",
		situation: "You're thinking about suicide, or worried about someone",
		name: "9-8-8 Suicide Crisis Helpline",
		contacts: [
			{ kind: "call", label: "9-8-8", value: "988" },
			{ kind: "text", label: "9-8-8", value: "988" },
		],
		detail: "24/7, anywhere in Canada.",
		source: "https://988.ca/",
		verifiedOn: V,
	},
	{
		id: "310-6789",
		situation: "You're in a mental health crisis in BC",
		name: "BC Mental Health & Crisis Response",
		contacts: [{ kind: "call", label: "310-6789", value: "3106789", note: "No area code" }],
		detail: "24/7, run by Crisis Centre BC.",
		source: "https://crisiscentre.bc.ca/get-support/crisis-lines/",
		verifiedOn: V,
	},
	{
		id: "here2talk-now",
		situation: "You want to talk to a counsellor right now",
		name: "Here2Talk",
		contacts: [{ kind: "call", label: "1-877-857-3397", value: "18778573397" }],
		detail: "Free and 24/7 for students at any BC post-secondary school. Also by app and web chat.",
		source: "https://here2talk.ca/main",
		verifiedOn: V,
	},
];

/* ── Resource cards ─────────────────────────────────────────────────── */

export const RESOURCES: Resource[] = [
	/* Crisis and 24/7 lines */
	{
		id: "988-helpline",
		name: "9-8-8 Suicide Crisis Helpline",
		category: "crisis",
		description:
			"Free support if you're thinking about suicide or worried about someone else. A safe space to talk, any hour of the day.",
		eligibility: "Anyone in Canada",
		hours: "24/7, every day of the year",
		contacts: [
			{ kind: "call", label: "9-8-8", value: "988" },
			{ kind: "text", label: "9-8-8", value: "988" },
		],
		url: "https://988.ca/",
		source: "https://988.ca/",
		verifiedOn: V,
	},
	{
		id: "crisis-centre-bc",
		name: "Crisis Centre BC",
		category: "crisis",
		description:
			"Crisis responders available around the clock by phone. Three lines: BC Mental Health & Crisis Response, the BC Suicide Prevention and Intervention Line (1-800-SUICIDE), and the Vancouver Coastal Regional Distress Line.",
		eligibility: "Anyone in BC",
		hours: "24/7",
		contacts: [
			{ kind: "call", label: "310-6789", value: "3106789", note: "No area code" },
			{ kind: "call", label: "1-800-784-2433", value: "18007842433", note: "1-800-SUICIDE" },
			{ kind: "call", label: "604-872-3311", value: "6048723311", note: "Vancouver Coastal" },
		],
		url: "https://crisiscentre.bc.ca/get-support/crisis-lines/",
		source: "https://crisiscentre.bc.ca/get-support/crisis-lines/",
		verifiedOn: V,
	},
	{
		id: "kuu-us",
		name: "KUU-US Crisis Line Society",
		category: "crisis",
		description:
			"Free, culturally safe crisis support for Indigenous people in BC, including a dedicated Métis line.",
		eligibility: "Indigenous people in BC",
		hours: "Phone 24/7. Chat and text 6 pm to 7 am.",
		contacts: [
			{ kind: "call", label: "1-800-588-8717", value: "18005888717", note: "Toll-free" },
			{ kind: "call", label: "1-833-638-4722", value: "18336384722", note: "Métis line" },
			{ kind: "text", label: "778-601-8009", value: "7786018009", note: "6 pm to 7 am" },
		],
		url: "https://www.kuu-uscrisisline.com/",
		source:
			"https://www.healthlinkbc.ca/mental-health-substance-use/mental-health/mental-health-supports-and-resources",
		verifiedOn: V,
	},
	{
		id: "hope-for-wellness",
		name: "Hope for Wellness Helpline",
		category: "crisis",
		description:
			"Counselling and crisis support for Indigenous Peoples across Canada, by phone or online chat. Available in English, French, Cree, Ojibway (Anishinaabemowin) and Inuktitut.",
		eligibility: "Indigenous people across Canada",
		hours: "24/7",
		contacts: [{ kind: "call", label: "1-855-242-3310", value: "18552423310", note: "Toll-free" }],
		url: "https://www.hopeforwellness.ca/",
		linkLabel: "Chat online",
		source: "https://www.hopeforwellness.ca/",
		verifiedOn: V,
	},
	{
		id: "irs-crisis-line",
		name: "National Indian Residential School Crisis Line",
		category: "crisis",
		description: "Crisis support for former Indian Residential School students and their families.",
		eligibility: "Survivors and their families",
		hours: "24 hours a day",
		contacts: [{ kind: "call", label: "1-866-925-4419", value: "18669254419", note: "Toll-free" }],
		url: "https://www.sac-isc.gc.ca/eng/1581971225188/1581971250953",
		source: "https://www.sac-isc.gc.ca/eng/1581971225188/1581971250953",
		verifiedOn: V,
	},
	{
		id: "victimlinkbc",
		name: "VictimLinkBC",
		category: "crisis",
		description:
			"Confidential, multilingual crisis support for victims of family and sexual violence, and information and referrals for all victims of crime.",
		eligibility: "Anyone in BC or the Yukon",
		hours: "24/7",
		contacts: [
			{ kind: "call", label: "1-800-563-0808", value: "18005630808" },
			{ kind: "text", label: "1-800-563-0808", value: "18005630808" },
		],
		url: "https://www2.gov.bc.ca/gov/content/justice/criminal-justice/victims-of-crime/victimlinkbc",
		source:
			"https://www2.gov.bc.ca/gov/content/justice/criminal-justice/victims-of-crime/victimlinkbc",
		verifiedOn: V,
	},
	{
		id: "ubc-community-safety",
		name: "UBC Community Safety",
		category: "crisis",
		description: "Call if you need help on campus, feel threatened, or notice suspicious activity.",
		hours: "24/7",
		contacts: [{ kind: "call", label: "604-822-2222", value: "6048222222" }],
		url: "https://students.ubc.ca/health/crisis-support-services/",
		linkLabel: "UBC crisis support page",
		source: "https://students.ubc.ca/health/crisis-support-services/",
		verifiedOn: V,
	},

	/* Urgent and emergency care near UBC */
	{
		id: "ubc-upcc",
		name: "UBC Urgent and Primary Care Centre",
		category: "urgent-care",
		description:
			"Same-day care for urgent but non-life-threatening concerns, including new or worsening mental health concerns. When it's busy, they may stop taking new patients before closing.",
		eligibility: "Walk-in only, no appointments",
		hours: "Mon to Sat 8 am to 10 pm. Sun 9 am to 5 pm. Open on statutory holidays.",
		location: "6165 Agronomy Road, UBC",
		contacts: [{ kind: "call", label: "236-466-6196", value: "2364666196" }],
		url: "https://www.vch.ca/en/location/ubc-urgent-and-primary-care-centre-upcc",
		source:
			"https://www.vch.ca/en/location/ubc-urgent-and-primary-care-centre-upcc/plan-your-visit",
		verifiedOn: V,
	},
	{
		id: "ubc-hospital-ed",
		name: "UBC Hospital Emergency Department",
		category: "urgent-care",
		description: "Emergency care on campus during the day and evening.",
		hours: "8 am to 8 pm, 7 days a week",
		location: "2211 Wesbrook Mall, UBC",
		contacts: [{ kind: "call", label: "604-822-7121", value: "6048227121", note: "Main line" }],
		url: "https://www.vch.ca/en/location/ubc-hospital",
		source: "https://www.vch.ca/en/location/ubc-hospital/plan-your-visit",
		verifiedOn: V,
	},
	{
		id: "vgh-ed",
		name: "Vancouver General Hospital Emergency Department",
		category: "urgent-care",
		description:
			"Full emergency and trauma care, including mental health. The Emergency Department is in the Jim Pattison Pavilion.",
		hours: "24/7",
		location: "Jim Pattison Pavilion, 899 West 12th Avenue, Vancouver",
		contacts: [{ kind: "call", label: "604-875-4111", value: "6048754111", note: "Switchboard" }],
		url: "https://www.vch.ca/en/location/vancouver-general-hospital",
		source: "https://www.vch.ca/en/location/vancouver-general-hospital/plan-your-visit",
		verifiedOn: V,
	},
	{
		id: "vch-aac",
		name: "Access and Assessment Centre (AAC)",
		category: "urgent-care",
		description:
			"Vancouver Coastal Health's walk-in and phone entry point for mental health and substance use care: assessment, crisis intervention, short-term treatment and referrals. It does not offer counselling.",
		eligibility: "Vancouver residents aged 17 and over, for non-life-threatening concerns",
		hours: "Walk in 7:30 am to 9:30 pm daily. Phone 7:30 am to 10 pm, 365 days a year.",
		location: "803 West 12th Avenue (VGH campus), Vancouver",
		contacts: [{ kind: "call", label: "604-675-3700", value: "6046753700" }],
		url: "https://www.vch.ca/en/location-service/access-and-assessment-centre-aac-vancouver-general-hospital",
		source:
			"https://www.vch.ca/en/location-service/access-and-assessment-centre-aac-vancouver-general-hospital",
		verifiedOn: V,
	},

	/* UBC services */
	{
		id: "ubc-shw",
		name: "UBC Student Health and Wellbeing",
		category: "ubc",
		description:
			"UBC's first point of contact for any mental health concern: counsellors, doctors, psychiatry referrals and prescriptions, in person or virtually. You can ask for identity-specific counselling. Confidential, and not shared with your faculty. UBC's old Counselling Services and Student Health Service pages now lead here.",
		eligibility: "UBC Vancouver students",
		hours: "Mon, Tue, Thu, Fri 8 am to 5 pm. Wed 8 am to 6 pm. Closed statutory holidays.",
		location: "Level 3, MacIsaac Health Building, 5955 University Boulevard",
		contacts: [{ kind: "call", label: "604-822-3811", value: "6048223811", note: "To book" }],
		url: "https://students.ubc.ca/health/mental-health-care-ubc/",
		source: "https://students.ubc.ca/health/mental-health-care-ubc/",
		verifiedOn: V,
	},
	{
		id: "ubc-group-counselling",
		name: "UBC group counselling",
		category: "ubc",
		description:
			"Confidential, staff-facilitated groups that run through the school year, such as a CBT skills group for depression, Navigating Anxiety, DBT Skills and Strengthening Connections. Some groups need a referral from a Student Health and Wellbeing clinician.",
		eligibility: "UBC Vancouver students",
		url: "https://students.ubc.ca/health/mental-health-care-ubc/group-counselling-programs/",
		source: "https://students.ubc.ca/health/mental-health-care-ubc/group-counselling-programs/",
		verifiedOn: V,
	},
	{
		id: "ubc-imhw",
		name: "Indigenous Mental Health and Wellbeing program",
		category: "ubc",
		description:
			"Free, confidential drop-in and brief counselling, planning sessions and mentoring for Indigenous students. Ask the Welcome Desk for IMHW support, or book “Counselling – Indigenous” online.",
		eligibility: "Students who self-declare as Indigenous",
		location: "MacIsaac Health Building (Level 3) or the First Nations Longhouse",
		contacts: [{ kind: "call", label: "604-822-3811", value: "6048223811" }],
		url: "https://students.ubc.ca/health/mental-health-care-ubc/indigenous-mental-health-wellbeing-program/",
		source:
			"https://students.ubc.ca/health/mental-health-care-ubc/indigenous-mental-health-wellbeing-program/",
		verifiedOn: V,
	},
	{
		id: "ubc-wellness-centre",
		name: "UBC Wellness Centre",
		category: "ubc",
		description:
			"A peer-hosted space where Wellness Centre Assistants answer questions about health and mental health resources. Not a crisis or medical service.",
		eligibility: "UBC students",
		hours: "Mon to Thu 11 am to 4 pm. Closed Fridays and statutory holidays.",
		location: "UBC Life Building, Room 1400 (6138 Student Union Boulevard)",
		contacts: [{ kind: "call", label: "604-822-8450", value: "6048228450" }],
		url: "https://students.ubc.ca/health/wellness-resources/wellness-centre/",
		source: "https://students.ubc.ca/health/wellness-resources/wellness-centre/",
		verifiedOn: V,
	},
	{
		id: "ubc-centre-for-accessibility",
		name: "Centre for Accessibility",
		category: "ubc",
		description:
			"Arranges academic and other accommodations for students with disabilities or ongoing medical conditions. Registration takes time, so start early in the term.",
		eligibility: "UBC Vancouver students",
		hours: "Weekdays from 8:30 am. Closing time varies by day (4 pm to 5 pm).",
		location: "Room 3110, Brock Commons South (6180 Walter Gage Road)",
		contacts: [{ kind: "call", label: "604-822-5844", value: "6048225844" }],
		url: "https://students.ubc.ca/about-student-services/centre-for-accessibility/",
		source: "https://students.ubc.ca/about-student-services/centre-for-accessibility/",
		verifiedOn: V,
	},
	{
		id: "ubc-svpro",
		name: "Sexual Violence Prevention and Response Office (SVPRO)",
		category: "ubc",
		description:
			"Confidential support for anyone affected by sexual or gender-based violence, wherever or whenever it happened. All genders welcome. Talking to SVPRO is not the same as making a report.",
		eligibility: "UBC community",
		hours: "Mon to Fri 8:30 am to 4:30 pm",
		location: "Room 2110, Brock Commons South (6180 Walter Gage Road)",
		contacts: [{ kind: "call", label: "604-822-1588", value: "6048221588" }],
		url: "https://svpro.ubc.ca/",
		source: "https://svpro.ubc.ca/",
		verifiedOn: V,
	},
	{
		id: "ams-sasc",
		name: "AMS Sexual Assault Support Centre (SASC)",
		category: "ubc",
		description:
			"Free, confidential crisis and short-term emotional support, support groups and advocacy for survivors of sexualized violence of all genders, and their friends and family. Drop in or call.",
		eligibility: "UBC students, staff and faculty",
		hours: "Weekdays 9 am to 8 pm. Weekends 11 am to 7 pm.",
		location: "AMS Nest, Room 3130",
		contacts: [{ kind: "call", label: "604-827-5180", value: "6048275180" }],
		url: "https://www.ams.ubc.ca/support-services/sasc/",
		source: "https://www.ams.ubc.ca/support-services/sasc/",
		verifiedOn: V,
	},
	{
		id: "ams-gss-health-plan",
		name: "AMS/GSS Health & Dental Plan",
		category: "ubc",
		description:
			"Covers psychologist visits, which can help with the cost of private therapy. AMS and GSS members are enrolled automatically unless they opt out. Check the plan's coverage details for amounts.",
		eligibility: "AMS and GSS members (not distance-only students)",
		url: "https://www.ams.ubc.ca/support-services/health-dental/",
		source: "https://www.ams.ubc.ca/support-services/health-dental/",
		verifiedOn: V,
	},

	/* BC and Canada (off-campus) */
	{
		id: "here2talk",
		name: "Here2Talk",
		category: "off-campus",
		description:
			"Free, confidential counselling and referrals by phone, app or web chat. No appointment needed. Counselling in other languages on request.",
		eligibility:
			"Students registered at any BC post-secondary school, including international and studying-abroad students",
		hours: "24/7",
		contacts: [
			{ kind: "call", label: "1-877-857-3397", value: "18778573397", note: "Toll-free in Canada" },
			{ kind: "call", label: "604-642-5212", value: "6046425212", note: "Direct" },
			{
				kind: "call",
				label: "+1-604-642-5212",
				value: "+16046425212",
				note: "From outside Canada",
			},
		],
		url: "https://here2talk.ca/",
		source: "https://here2talk.ca/main",
		verifiedOn: V,
	},
	{
		id: "healthlink-bc",
		name: "HealthLink BC 8-1-1",
		category: "off-campus",
		description:
			"Free health advice. A navigator can connect you with a registered nurse or help you find mental health services near you. Translation in over 130 languages.",
		eligibility: "Anyone in BC",
		hours: "Navigators and nurses 24/7",
		contacts: [
			{ kind: "call", label: "8-1-1", value: "811" },
			{ kind: "call", label: "7-1-1", value: "711", note: "Deaf and hard of hearing" },
		],
		url: "https://www.healthlinkbc.ca/mental-health-substance-use",
		source: "https://www.healthlinkbc.ca/",
		verifiedOn: V,
	},
	{
		id: "foundry-bc",
		name: "Foundry BC",
		category: "off-campus",
		description:
			"Free, confidential counselling, peer support, health care and groups at Foundry centres or through Foundry Virtual BC. No referral needed. Not a crisis service.",
		eligibility: "Young people aged 12 to 24 in BC",
		url: "https://foundrybc.ca/",
		source: "https://foundrybc.ca/",
		verifiedOn: V,
	},
	{
		id: "bounceback",
		name: "BounceBack",
		category: "off-campus",
		description:
			"A free skill-building program from CMHA BC for low mood, mild to moderate depression, anxiety, stress or worry. The online and video versions start as soon as you sign up. Phone coaching needs a referral from a doctor, nurse practitioner or counsellor.",
		eligibility: "Anyone in BC aged 13 and over",
		contacts: [{ kind: "call", label: "1-866-639-0522", value: "18666390522" }],
		url: "https://bouncebackbc.ca/",
		source: "https://bouncebackbc.ca/faqs/",
		verifiedOn: V,
	},

	/* Men's mental health */
	{
		id: "headsupguys",
		name: "HeadsUpGuys",
		category: "mens-health",
		description:
			"Men's mental health resource based at UBC and led by a UBC psychiatry professor. Anonymous depression self-check, free self-guided courses, 100+ recovery stories from men, and a therapist directory.",
		eligibility: "Free, online",
		url: "https://headsupguys.org/",
		source: "https://headsupguys.org/mens-mental-health-research/",
		verifiedOn: V,
	},
	{
		id: "headsupguys-check",
		name: "HeadsUpGuys Depression Check",
		category: "mens-health",
		description:
			"A short, anonymous self-check. No personal information required. Not a diagnosis, but a good place to start a conversation with a doctor or counsellor.",
		eligibility: "Anonymous, online",
		url: "https://headsupguys.org/mental-health-screening-tools/depression-check/",
		source: "https://headsupguys.org/mental-health-screening-tools/depression-check/",
		verifiedOn: V,
	},
	{
		id: "movember",
		name: "Movember: men's mental health",
		category: "mens-health",
		description:
			"Practical guides on spotting the signs, starting a conversation with a mate who's struggling, and building mental fitness.",
		eligibility: "Online",
		url: "https://movember.com/mental-fitness",
		source: "https://movember.com/mental-fitness",
		verifiedOn: V,
	},

	/* Peer support */
	{
		id: "ams-peer-support",
		name: "AMS Peer Support",
		category: "peer-support",
		description:
			"Free, confidential one-on-one sessions with trained student volunteers, for stress, loneliness, relationships, burnout and more. Book online or drop in. Up to 4 sessions per term. Not counselling.",
		eligibility: "UBC students",
		hours: "Mon to Fri 10 am to 5 pm (last session starts 4:30 pm)",
		location: "AMS Nest, Room 3125",
		url: "https://www.ams.ubc.ca/support-services/student-services/peer-support/",
		source: "https://www.ams.ubc.ca/support-services/student-services/peer-support/",
		verifiedOn: V,
	},
	{
		id: "kaleidoscope",
		name: "The Kaleidoscope",
		category: "peer-support",
		description:
			"Free, confidential peer-led support groups run by people with lived experience. Join online from home.",
		eligibility: "Anyone. One weekly group is just for students.",
		hours: "Student group Tuesdays 7 pm to 8 pm PT",
		url: "https://www.the-kaleidoscope.com/",
		source: "https://www.the-kaleidoscope.com/",
		verifiedOn: V,
	},
	{
		id: "mmhc-events",
		name: "UBC MMHC meetups",
		category: "peer-support",
		description:
			"Our own discussions, hikes and socials: a low-pressure way to talk with other guys. We're a peer community, not a counselling service.",
		eligibility: "UBC students",
		url: "/events",
		linkLabel: "See upcoming events",
		source: "/events",
		verifiedOn: V,
	},

	/* Reading and self-help */
	{
		id: "ubc-wellbeing-courses",
		name: "UBC wellbeing courses on Canvas",
		category: "reading",
		description:
			"Self-paced courses such as “Mental Health: The Basics” and “How to Help a Peer”. Log in with your CWL to enrol.",
		eligibility: "UBC students",
		url: "https://students.ubc.ca/health/wellness-resources/wellbeing-training-education/",
		source: "https://students.ubc.ca/health/wellness-resources/wellbeing-training-education/",
		verifiedOn: V,
	},
	{
		id: "heretohelp-self-tests",
		name: "HeretoHelp screening self-tests",
		category: "reading",
		description:
			"Short self-tests for depression, anxiety, mental well-being and body image from the BC Partners for Mental Health and Substance Use Information. Print your results to bring to an appointment.",
		eligibility: "Online",
		url: "https://www.heretohelp.bc.ca/screening-self-tests",
		source: "https://www.heretohelp.bc.ca/screening-self-tests",
		verifiedOn: V,
	},
];

/* ── Club blog posts (internal links) ───────────────────────────────── */

const BLOG_PICKS: { slug: string; description: string }[] = [
	{
		slug: "cbt-introspection",
		description:
			"How thoughts, emotions and behaviours feed each other, and how to use that for reflection.",
	},
	{
		slug: "life-audit",
		description: "A step-by-step reflection on what's holding you back and where you want to go.",
	},
	{
		slug: "creativity-over-consumption",
		description:
			"Why endless scrolling feeds avoidance, and practical ways to be more intentional.",
	},
];

export const BLOG_RESOURCES: Resource[] = BLOG_PICKS.flatMap(({ slug, description }) => {
	const post = BLOG_POSTS.find((p) => p.slug === slug);
	if (!post) return [];
	return [
		{
			id: `blog-${slug}`,
			name: post.title,
			category: "reading" as const,
			description,
			url: `/blog/${slug}`,
			linkLabel: "Read on our blog",
			source: `/blog/${slug}`,
			verifiedOn: V,
		},
	];
});

export function resourcesIn(category: ResourceCategory): Resource[] {
	const list = RESOURCES.filter((r) => r.category === category);
	return category === "reading" ? [...BLOG_RESOURCES, ...list] : list;
}

/* ── Resource Finder metadata ───────────────────────────────────────── */

/**
 * Finder-facing groupings, separate from the older page-section `category`.
 * A resource can belong to more than one group (e.g. a free online counselling
 * service is both "Counselling" and "Online Resources").
 */
export type FinderCategory =
	| "counselling"
	| "peer-support"
	| "crisis"
	| "wellness"
	| "academic"
	| "online";

export type ResourceFormat = "in-person" | "online";

export interface FinderMeta {
	categories: FinderCategory[];
	/** Who runs the service. Only filled where the official source names it. */
	organization?: string;
	/** True only when the source says the service is free. */
	free?: boolean;
	/** How you can reach the service. "online" includes phone, text and web. */
	formats: ResourceFormat[];
	/** True for services limited to the UBC community. */
	ubcSpecific?: boolean;
}

export type FinderResource = Resource & { finder: FinderMeta };

const FINDER_META: Record<string, FinderMeta> = {
	/* Crisis and 24/7 lines */
	"988-helpline": {
		categories: ["crisis", "online"],
		organization: "9-8-8 Suicide Crisis Helpline",
		free: true,
		formats: ["online"],
	},
	"crisis-centre-bc": {
		categories: ["crisis", "online"],
		organization: "Crisis Centre BC",
		free: true,
		formats: ["online"],
	},
	"kuu-us": {
		categories: ["crisis", "online"],
		organization: "KUU-US Crisis Line Society",
		free: true,
		formats: ["online"],
	},
	"hope-for-wellness": {
		categories: ["crisis", "online"],
		organization: "Government of Canada",
		free: true,
		formats: ["online"],
	},
	"irs-crisis-line": {
		categories: ["crisis", "online"],
		organization: "Government of Canada",
		free: true,
		formats: ["online"],
	},
	victimlinkbc: {
		categories: ["crisis", "online"],
		organization: "Government of BC",
		free: true,
		formats: ["online"],
	},
	"ubc-community-safety": {
		categories: ["crisis"],
		organization: "UBC",
		formats: ["in-person", "online"],
		ubcSpecific: true,
	},

	/* Urgent and emergency care near UBC */
	"ubc-upcc": {
		categories: ["crisis"],
		organization: "Vancouver Coastal Health",
		formats: ["in-person"],
		ubcSpecific: true,
	},
	"ubc-hospital-ed": {
		categories: ["crisis"],
		organization: "Vancouver Coastal Health",
		formats: ["in-person"],
		ubcSpecific: true,
	},
	"vgh-ed": {
		categories: ["crisis"],
		organization: "Vancouver Coastal Health",
		formats: ["in-person"],
	},
	"vch-aac": {
		categories: ["crisis"],
		organization: "Vancouver Coastal Health",
		formats: ["in-person", "online"],
	},

	/* UBC services */
	"ubc-shw": {
		categories: ["counselling"],
		organization: "UBC",
		formats: ["in-person", "online"],
		ubcSpecific: true,
	},
	"ubc-group-counselling": {
		categories: ["counselling"],
		organization: "UBC",
		formats: ["in-person"],
		ubcSpecific: true,
	},
	"ubc-imhw": {
		categories: ["counselling"],
		organization: "UBC",
		free: true,
		formats: ["in-person"],
		ubcSpecific: true,
	},
	"ubc-wellness-centre": {
		categories: ["peer-support", "wellness"],
		organization: "UBC",
		formats: ["in-person"],
		ubcSpecific: true,
	},
	"ubc-centre-for-accessibility": {
		categories: ["academic"],
		organization: "UBC",
		formats: ["in-person"],
		ubcSpecific: true,
	},
	"ubc-svpro": {
		categories: ["wellness"],
		organization: "UBC",
		formats: ["in-person", "online"],
		ubcSpecific: true,
	},
	"ams-sasc": {
		categories: ["wellness"],
		organization: "AMS",
		free: true,
		formats: ["in-person", "online"],
		ubcSpecific: true,
	},
	"ams-gss-health-plan": {
		categories: ["wellness"],
		organization: "AMS",
		formats: ["online"],
		ubcSpecific: true,
	},

	/* BC and Canada (off-campus) */
	here2talk: {
		categories: ["counselling", "online"],
		organization: "Government of BC",
		free: true,
		formats: ["online"],
	},
	"healthlink-bc": {
		categories: ["wellness", "online"],
		organization: "Government of BC",
		free: true,
		formats: ["online"],
	},
	"foundry-bc": {
		categories: ["counselling", "wellness"],
		organization: "Foundry BC",
		free: true,
		formats: ["in-person", "online"],
	},
	bounceback: {
		categories: ["wellness", "online"],
		organization: "CMHA BC",
		free: true,
		formats: ["online"],
	},

	/* Men's mental health */
	headsupguys: {
		categories: ["wellness", "online"],
		organization: "HeadsUpGuys",
		free: true,
		formats: ["online"],
	},
	"headsupguys-check": {
		categories: ["wellness", "online"],
		organization: "HeadsUpGuys",
		free: true,
		formats: ["online"],
	},
	movember: {
		categories: ["wellness", "online"],
		organization: "Movember",
		free: true,
		formats: ["online"],
	},

	/* Peer support */
	"ams-peer-support": {
		categories: ["peer-support"],
		organization: "AMS",
		free: true,
		formats: ["in-person"],
		ubcSpecific: true,
	},
	kaleidoscope: {
		categories: ["peer-support", "online"],
		organization: "The Kaleidoscope",
		free: true,
		formats: ["online"],
	},
	"mmhc-events": {
		categories: ["peer-support"],
		organization: "UBC MMHC",
		formats: ["in-person"],
		ubcSpecific: true,
	},

	/* Reading and self-help */
	"ubc-wellbeing-courses": {
		categories: ["wellness", "online"],
		organization: "UBC",
		formats: ["online"],
		ubcSpecific: true,
	},
	"heretohelp-self-tests": {
		categories: ["wellness", "online"],
		organization: "BC Partners for Mental Health and Substance Use Information",
		free: true,
		formats: ["online"],
	},
};

const BLOG_FINDER_META: FinderMeta = {
	categories: ["wellness", "online"],
	organization: "UBC MMHC",
	free: true,
	formats: ["online"],
};

/** Every card on /resources, paired with its finder metadata. */
export const FINDER_RESOURCES: FinderResource[] = [...RESOURCES, ...BLOG_RESOURCES].map(
	(resource) => ({
		...resource,
		finder: FINDER_META[resource.id] ??
			(resource.id.startsWith("blog-") ? BLOG_FINDER_META : undefined) ?? {
				categories: [],
				formats: [],
			},
	})
);
