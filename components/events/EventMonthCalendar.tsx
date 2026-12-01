import MonthCalendar from "@/components/events/MonthCalendar";
import { formatMonthLabel } from "@/components/events/calendarFormat";
import {
	addMonths,
	formatMonthParam,
	getMonthCalendarEvents,
	monthsBetween,
	resolveCalendarMonth,
	type MonthCalendarEvent,
	type YearMonth,
} from "@/lib/calendarMonth";

export function monthViewHref(month?: YearMonth): string {
	return month ? `/events?view=month&month=${formatMonthParam(month)}` : "/events?view=month";
}

function monthLink(month: YearMonth) {
	return { href: monthViewHref(month), label: formatMonthLabel(month.year, month.month) };
}

/** Server part of the month view: resolves ?month=YYYY-MM and loads that month's events. */
export default async function EventMonthCalendar({ month: monthParam }: { month?: string }) {
	const { month, current, earliest, latest } = resolveCalendarMonth(monthParam);

	let events: MonthCalendarEvent[] = [];
	let loadError = false;
	try {
		events = await getMonthCalendarEvents(month);
	} catch (error) {
		console.error("Failed to load calendar events for month view", error);
		loadError = true;
	}

	const isCurrent = monthsBetween(current, month) === 0;

	return (
		<MonthCalendar
			key={formatMonthParam(month)}
			year={month.year}
			month={month.month}
			events={events}
			prev={monthsBetween(earliest, month) > 0 ? monthLink(addMonths(month, -1)) : null}
			next={monthsBetween(month, latest) > 0 ? monthLink(addMonths(month, 1)) : null}
			today={
				isCurrent
					? null
					: { href: monthViewHref(), label: formatMonthLabel(current.year, current.month) }
			}
			loadError={loadError}
		/>
	);
}
