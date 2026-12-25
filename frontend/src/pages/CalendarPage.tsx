import { Calendar } from "../features/calendar/components/calendar/Calendar"
import { CalendarHeader } from "../features/calendar/components/calendar-header/CalendarHeader"
import { RealDayChangerWrapper } from "../features/calendar/components/RealDayChangerWrapper"
import { DateContextProvider } from "../features/calendar/context/DateContextProvider"

export const CalendarPage = () => {
    return (
        <>
            <DateContextProvider>
                <CalendarHeader />
                <Calendar />
                <RealDayChangerWrapper />
            </DateContextProvider>
        </>
    )
}