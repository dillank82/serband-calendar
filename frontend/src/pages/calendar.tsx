import { Calendar } from "../Components/Calendar/Calendar"
import { CalendarHeader } from "../Components/CalendarHeader/CalendarHeader"
import { RealDayChangerWrapper } from "../Components/RealDayChangerWrapper/RealDayChangerWrapper"
import { DateContextProvider } from "../Context/DateContextProvider"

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