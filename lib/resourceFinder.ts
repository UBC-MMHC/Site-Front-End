import type { FinderCategory, FinderResource, ResourceFormat } from "@/app/resources/resourcesData";

/**
 * Pure search + filter logic for the Resource Finder.
 * Kept free of React so it can be tested and reused anywhere.
 */

export type CategoryFilter = "all" | FinderCategory;

export type FilterTag = "free" | "in-person" | "online" | "ubc";

export interface FinderState {
	query: string;
	category: CategoryFilter;
	tags: FilterTag[];
}

export const EMPTY_FINDER_STATE: FinderState = {
	query: "",
	category: "all",
	tags: [],
};

export const CATEGORY_LABELS: Record<FinderCategory, string> = {
	counselling: "Counselling",
	"peer-support": "Peer Support",
	crisis: "Crisis Support",
	wellness: "Physical Activity and Wellness",
	academic: "Academic Support",
	online: "Online Resources",
};

export const CATEGORY_ORDER: FinderCategory[] = [
	"counselling",
	"peer-support",
	"crisis",
	"wellness",
	"academic",
	"online",
];

export const TAG_LABELS: Record<FilterTag, string> = {
	free: "Free",
	"in-person": "In-person",
	online: "Online",
	ubc: "UBC-specific",
};

export const TAG_ORDER: FilterTag[] = ["free", "in-person", "online", "ubc"];

export const NO_RESULTS_MESSAGE =
	"No resources match that search. Try a different word, remove a filter, or clear everything to start again.";

function hasFormat(resource: FinderResource, format: ResourceFormat) {
	return resource.finder.formats.includes(format);
}

/** Text that a search can match, lowercased once per resource. */
export function searchableText(resource: FinderResource): string {
	const categories = resource.finder.categories.map((category) => CATEGORY_LABELS[category]);
	return [
		resource.name,
		resource.finder.organization,
		resource.description,
		resource.eligibility,
		resource.hours,
		resource.location,
		resource.linkLabel,
		...categories,
	]
		.filter(Boolean)
		.join(" ")
		.toLowerCase();
}

function matchesTag(resource: FinderResource, tag: FilterTag): boolean {
	switch (tag) {
		case "free":
			return resource.finder.free === true;
		case "in-person":
			return hasFormat(resource, "in-person");
		case "online":
			return hasFormat(resource, "online");
		case "ubc":
			return resource.finder.ubcSpecific === true;
	}
}

/**
 * Search terms are ANDed, and each term may match any searchable field.
 * Category and extra tags are also ANDed with the search.
 */
export function filterResources(resources: FinderResource[], state: FinderState): FinderResource[] {
	const terms = state.query.trim().toLowerCase().split(/\s+/).filter(Boolean);

	return resources.filter((resource) => {
		if (state.category !== "all" && !resource.finder.categories.includes(state.category)) {
			return false;
		}

		if (!state.tags.every((tag) => matchesTag(resource, tag))) {
			return false;
		}

		if (terms.length > 0) {
			const haystack = searchableText(resource);
			if (!terms.every((term) => haystack.includes(term))) return false;
		}

		return true;
	});
}

export function toggleTag(tags: FilterTag[], tag: FilterTag): FilterTag[] {
	return tags.includes(tag) ? tags.filter((item) => item !== tag) : [...tags, tag];
}
