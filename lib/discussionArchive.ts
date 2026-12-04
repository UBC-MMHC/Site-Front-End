/** Shared anchors for the Discussions & Journaling archive. */

/** HTML id of an academic-year section on /events/archive. */
export function discussionArchiveYearId(year: string): string {
	return `archive-year-${year.replace("/", "-")}`;
}

/** Link to the matching academic-year section on /events/archive. */
export function discussionArchiveYearHref(year: string): string {
	return `/events/archive#${discussionArchiveYearId(year)}`;
}
