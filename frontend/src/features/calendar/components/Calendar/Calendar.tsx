import './Calendar.css'
import { DaysOfWeek } from '../days-of-week/DaysOfWeek'
import { DaysPanel } from "../days-panel/DaysPanel"
import { ReactNode } from 'react'

export const Calendar = (): ReactNode => {

    return(
        <div className="calendar">
            <DaysOfWeek />
            <DaysPanel />
        </div>
    )
}