import {format, isSameMonth, isSameDay,isWithinInterval,startOfWeek,isToday} from "date-fns";
import type {CalendarEvent} from "../types.ts";
import {EventBar} from "./EventBar.tsx";
import {useCalendar} from "../context/CalenderContext.tsx";


function isStartOfEvent(event, day) {
    return isSameDay(day,event.startDate)
}


export const DayCell = ({day, currentMonth, events}: { day: Date, currentMonth: Date, events: CalendarEvent[] }) => {
    const { state, dispatch } = useCalendar();
    return (
        <div
            className={`border-r pb-6 text-xs text-black overflow-visible min-h-[80px] ${
                isSameMonth(day, currentMonth)
                    ? "bg-white"
                    : "bg-gray-50 text-gray-400"
            }`}
        >
            <button className={`button p-2 ${isToday(day) ? "text-blue-500 font-bold" : ""}`} onClick={()=>dispatch({type:"OPEN_MODAL",payload:{date:day}})}>{format(day, "d")}</button>
            {
               events.map((event) => {
                    return (
                        <>{!isStartOfEvent(event,day)&&isWithinInterval(day,{start: event.startDate, end: event.endDate}) ? <div key={event.id+'fillDiv'} className="h-[21px]"></div>:<div className="h-[1px]" key={event.id+"emptyDiv"}></div>}
                        {isStartOfEvent(event,day)&&  <EventBar key={event.segmentId} event={event}/>}
                        </>
                    )
                })
            }
        </div>
    )
}
