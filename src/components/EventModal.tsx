import { useState, useEffect } from "react";
import {differenceInCalendarWeeks,startOfDay, endOfDay, format} from "date-fns";
import {useCalendar} from "../context/CalenderContext.tsx";

export const EventModal = () => {
    const { state, dispatch } = useCalendar();
    const isEdit = !!state.selectedEvent;

    const [title, setTitle] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [color, setColor] = useState("#3b82f6");

    useEffect(() => {
        if (isEdit && state.selectedEvent) {
            const ev = state.selectedEvent;
            setTitle(ev.title);
            setStartDate(format(ev.startDate, "yyyy-MM-dd"));
            setEndDate(format(ev.endDate, "yyyy-MM-dd"));
            setColor(ev.color || "#3b82f6");
        } else if (state.selectedDate) {
            const d = state.selectedDate;
            setStartDate(format(d, "yyyy-MM-dd"));
            setEndDate(format(d, "yyyy-MM-dd"));
        }
    }, [state.selectedEvent, state.selectedDate]);

    const save = () => {
        const ev = {
            id: state.selectedEvent?.id || crypto.randomUUID(),
            title,
            startDate: startOfDay(startDate),
            endDate: endOfDay(endDate),
            color,
        };

        dispatch({
            type: isEdit ? "UPDATE_EVENT" : "ADD_EVENT",
            payload: ev,
        });
    };

    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
            <div className="bg-white p-4 rounded-md shadow-lg w-80">

                <h2 className="font-semibold text-lg mb-3">
                    {isEdit ? "Edit Event" : "Create Event"}
                </h2>

                {/* Fields */}
                <input className="border p-1 w-full mb-2"
                       placeholder="Event title"
                       value={title}
                       onChange={(e) => setTitle(e.target.value)}
                />
                <input type="date" className="border p-1 w-full mb-2"
                       value={startDate}
                       onChange={(e) => setStartDate(e.target.value)}
                />
                <input type="date" className="border p-1 w-full mb-2"
                       value={endDate}
                       onChange={(e) => setEndDate(e.target.value)}
                />
                <input type="color" className="w-full h-8 mb-4"
                       value={color}
                       onChange={(e) => setColor(e.target.value)}
                />

                {/* Actions */}
                <div className="flex justify-between">
                    {isEdit && (
                        <button
                            className="text-red-500"
                            onClick={() =>
                                dispatch({
                                    type: "DELETE_EVENT",
                                    payload: state.selectedEvent!.id,
                                })
                            }
                        >
                            Delete
                        </button>
                    )}

                    <div className="flex gap-2 ml-auto">
                        <button
                            className="px-3 py-1 border rounded"
                            onClick={() => dispatch({ type: "CLOSE_MODAL" })}
                        >
                            Cancel
                        </button>
                        <button
                            className="px-3 py-1 bg-blue-600 text-white rounded"
                            onClick={save}
                            disabled={!title}
                        >
                            Save
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
};
