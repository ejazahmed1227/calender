import { differenceInCalendarDays } from 'date-fns';
import type {CalenderEvent} from "../types.ts";
import {useCalendar} from "../context/CalenderContext.tsx";

const getWidthPercentage = (startDate, endDate) => {
    const days = differenceInCalendarDays(endDate, startDate) + 1; // inclusive
    const fullWidth = days * 100; // e.g. 3 days → 300%
    const adjustedWidth = fullWidth - 5; // subtract 5%
    return `${adjustedWidth}%`;
};


export const EventBar = ({event}: { event: CalenderEvent }) => {
    const {state, dispatch} = useCalendar();
    return (
        <div
            className={`text-white relative rounded-sm h-[20px] pl-1 cursor-pointer`}
            style={{backgroundColor: event.color,width: getWidthPercentage(event.startDate, event.endDate)}}
            onClick={()=>dispatch({type:"OPEN_MODAL",payload:{event,date:event.startDate}})}
        >
               {event.title}
        </div>
    );
};