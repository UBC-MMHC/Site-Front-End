import { EVENT_CATEGORIES, type EventCategory } from "./pastEvents";

export type CalendarCategory = EventCategory | "Calendar Events";

export function categorizeCalendarEvent(title: string, description: string): CalendarCategory {
	const categoryMatch = description.match(/^\s*CATEGORY:\s*(.+?)\s*$/im);

	if (categoryMatch) {
		const explicitCategory = EVENT_CATEGORIES.find(
			(category) => category.toLowerCase() === categoryMatch[1].trim().toLowerCase()
		);

		if (explicitCategory) {
			return explicitCategory;
		}
	}

	const text = `${title} ${description}`.toLowerCase();

	if (/hike|hiking|nature walk|beach|outdoor adventure/.test(text)) {
		return "Outdoor Adventures";
	}

	if (
		/volleyball|basketball|calisthenics|5km|5k|running|run club|workout|fitness|sports/.test(text)
	) {
		return "Sports & Fitness";
	}

	if (/mental health|discussion|wellness|mindfulness|support circle|workshop/.test(text)) {
		return "Discussions & Wellness";
	}

	if (/social|game night|meetup|dinner|community gathering/.test(text)) {
		return "Socials & Community";
	}

	if (/study|studying|academic|exam prep|study session/.test(text)) {
		return "Study & Academic Support";
	}

	return "Calendar Events";
}

export function cleanCalendarDescription(description: string): string {
	return description
		.replace(/^\s*IMAGE:\s*https?:\/\/[^\s<>]+/gim, "")
		.replace(/^\s*CATEGORY:\s*.+$/gim, "")
		.replace(/^\s*FEATURED\s*$/gim, "")
		.replace(/<[^>]+>/g, "")
		.trim();
}
