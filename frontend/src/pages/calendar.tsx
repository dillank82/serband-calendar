import { Calendar } from "../features/calendar/components/Calendar/Calendar"
import { CalendarHeader } from "../features/calendar/components/CalendarHeader/CalendarHeader"
import { RealDayChangerWrapper } from "../features/calendar/components/RealDayChangerWrapper/RealDayChangerWrapper"
import { DateContextProvider } from "../features/calendar/Context/DateContextProvider"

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