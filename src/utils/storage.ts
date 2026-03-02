import type { CalendarEvent } from "../types";

const STORAGE_KEY = "calendar_events";

export function saveEvents(events: CalendarEvent[]) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
}

export function loadEvents(): CalendarEvent[] {
    const json = localStorage.getItem(STORAGE_KEY);
    if (!json) return [];
    try {
        const events= JSON.parse(json);
        return events.map((event: CalendarEvent) => ({
            ...event,
            startDate: new Date(event.startDate),
            endDate: new Date(event.endDate),
        }));

    } catch {
        return [];
    }
}
