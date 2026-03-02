import {MonthCalender} from "./components/MonthCalender.tsx";
import {EventModal} from "./components/EventModal.tsx";
import {useCalendar} from "./context/CalenderContext.tsx";

function App() {
    const {state, dispatch} = useCalendar();
    const currentMonth = new Date();
    return (
        <>
            <MonthCalender currentMonth={currentMonth} events={state.events}></MonthCalender>
            {
                state.isModalOpen && state.selectedDate && <EventModal ></EventModal>}
        </>
    )
}

export default App
