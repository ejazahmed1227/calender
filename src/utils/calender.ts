import {
    startOfMonth,
    endOfMonth,
    startOfWeek,
    endOfWeek,
    addDays,
    isBefore,
    isAfter,
    differenceInCalendarDays,
    differenceInCalendarWeeks,
    getDay,
    min,
    max,
    startOfDay,
    endOfDay
} from "date-fns";
import type { CalendarEvent } from "../types.ts";

/**
 * Build a matrix of weeks for the given month.
 * Each week is an array of 7 Date objects.
 */
export function getMonthWeeks(currentMonth: Date): Date[][] {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(currentMonth);

    const calendarStart = startOfWeek(monthStart); // Sunday
    const calendarEnd = endOfWeek(monthEnd);

    const weeks: Date[][] = [];
    let current = calendarStart;

    while (current <= calendarEnd) {
        const week: Date[] = [];
        for (let i = 0; i < 7; i++) {
            week.push(current);
            current = addDays(current, 1);
        }
        weeks.push(week);
    }

    return weeks;
}

/**
 * Monday = 0, Sunday = 6
 */
export function getWeekdayIndex(date: Date): number {
    const jsDay = getDay(date); // 0=Sunday
    return (jsDay + 6) % 7;
}

export const splitEventByWeeks = (event: CalendarEvent): CalendarEvent[] => {
    const result: CalendarEvent[] = [];

    let currentStart = startOfDay(event.startDate);
    const finalEnd = endOfDay(event.endDate);

    while (true) {
        const weekEnd = endOfWeek(currentStart);//Saturday
        const splitEnd = endOfDay(min([finalEnd, weekEnd]));

        result.push({
            ...event,
            segmentId: crypto.randomUUID(),
            segmentStartDate: startOfDay(currentStart),
            segmentEndDate: splitEnd,
        });

        if (!isAfter(finalEnd, weekEnd)) break;

        // Move to next calendar day properly (start at beginning of day)
        currentStart = startOfDay(new Date(weekEnd.getTime() + 24 * 60 * 60 * 1000));
    }

    return result;
};


export const processEvents = (events:CalendarEvent[]):CalendarEvent[] => {
    const finalEvents = [];

    for (const event of events) {
        const spansMultipleWeeks =
            differenceInCalendarWeeks(event.endDate, event.startDate) > 0;
        if (spansMultipleWeeks) {
            const splits = splitEventByWeeks(event);
            finalEvents.push(...splits);
        } else {
            finalEvents.push({
                ...event,
                segmentId: event.id,
                segmentStartDate: startOfDay(event.startDate),
                segmentEndDate: endOfDay(event.endDate),
            });
        }
    }

    return finalEvents;
};
