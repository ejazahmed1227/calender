import React from "react";
import {getMonthWeeks,processEvents} from "../utils/calender.ts";
import {DayCell} from "./DayCell.tsx";
import type {CalenderEvent} from "../types.ts";
import {isWithinInterval} from "date-fns"

const weekdayLabels: string[] = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

 function getEventsForDay(
    events: CalenderEvent[],
    day: Date
): CalenderEvent[] {
     const processedEvents=processEvents(events);
    return processedEvents.filter((ev) =>
        isWithinInterval(day, { start: ev.startDate, end: ev.endDate })
    );
}


export const MonthCalender: React.FC = ({currentMonth, events}: { currentMonth: Date, events: CalenderEvent[] }) => {
    const weeks = getMonthWeeks(currentMonth);
    return (
        <div className="month-calender border rounded-lg  mx-auto overflow-hidden">
            {/*weekly header*/}
            <div className="weekly-header grid grid-cols-7 bg-gray-100 border-b">
                {weekdayLabels.map((label) => (
                    <div key={label} className="weekly-header-item text-center py-2 text-xs font-medium text-gray-600">
                        {label}
                    </div>
                ))}
            </div>
            {/*weeks*/}
            <div className="flex flex-col">
                {
                    weeks.map((week, weekIndex) => {
                        return (
                            <div key={weekIndex} className="grid grid-cols-7 border-b relative">
                                {
                                    week.map((day, dayIndex) => {
                                        return (
                                            <>
                                                <DayCell key={dayIndex} day={day} currentMonth={currentMonth}
                                                         events={getEventsForDay(events, day)}/>
                                            </>
                                        )
                                    })
                                }</div>
                        )
                    })
                }
            </div>

        </div>
    );
};