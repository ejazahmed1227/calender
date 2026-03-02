import {
    createContext,
    useContext,
    useReducer,
    useEffect
} from "react";
import type { ReactNode } from "react";
import type { CalendarEvent} from "../types.ts";
import { loadEvents, saveEvents } from "../utils/storage";


export interface CalendarState {
    events: CalendarEvent[];
    selectedDate: Date | null;
    selectedEvent: CalendarEvent | null;
    isModalOpen: boolean;
}

type Action =
    | { type: "OPEN_MODAL"; payload?: { date?: Date; event?: CalendarEvent } }
    | { type: "CLOSE_MODAL" }
    | { type: "ADD_EVENT"; payload: CalendarEvent }
    | { type: "UPDATE_EVENT"; payload: CalendarEvent }
    | { type: "DELETE_EVENT"; payload: string };

const initialState: CalendarState = {
    events: loadEvents(),
    selectedDate: null,
    selectedEvent: null,
    isModalOpen: false,
};

function reducer(state: CalendarState, action: Action): CalendarState {
    switch (action.type) {
        case "OPEN_MODAL":
            console.log(action.payload);
            return {
                ...state,
                isModalOpen: true,
                selectedDate: action.payload?.date || null,
                selectedEvent: action.payload?.event || null,
            };

        case "CLOSE_MODAL":
            return {
                ...state,
                isModalOpen: false,
                selectedDate: null,
                selectedEvent: null,
            };

        case "ADD_EVENT":

            return {
                ...state,
                events: [...state.events, action.payload],
                isModalOpen: false,
            };

        case "UPDATE_EVENT":
            return {
                ...state,
                events: state.events.map((e) =>
                    e.id === action.payload.id ? action.payload : e
                ),
                isModalOpen: false,
                selectedEvent: null,
            };

        case "DELETE_EVENT":
            return {
                ...state,
                events: state.events.filter((e) => e.id !== action.payload),
                isModalOpen: false,
                selectedEvent: null,
            };

        default:
            return state;
    }
}

const CalendarContext = createContext<{
    state: CalendarState;
    dispatch: React.Dispatch<Action>;
} | null>(null);

export function CalendarProvider({ children }: { children: ReactNode }) {
    const [state, dispatch] = useReducer(reducer, initialState);

    useEffect(() => {
        saveEvents(state.events);
    }, [state.events]);

    return (
        <CalendarContext.Provider value={{ state, dispatch }}>
            {children}
        </CalendarContext.Provider>
    );
}

export function useCalendar() {
    const context = useContext(CalendarContext);
    if (!context)
        throw new Error("useCalendar must be used within CalendarProvider");
    return context;
}
