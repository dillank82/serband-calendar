import { ReactNode } from 'react'
import { MonthSwitcher } from '../switchers/month-switcher/MonthSwitcher'
import { YearSwitcher } from '../switchers/year-switcher/YearSwitcher'
import './CalendarHeader.css'

export const CalendarHeader = (): ReactNode => {

    return(
        <header className='calendar-header'>
            <MonthSwitcher />
            <YearSwitcher />
        </header>
    )
}