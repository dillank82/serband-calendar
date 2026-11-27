import { ReactNode, useState } from "react";
import { DateContext } from "./DateContext";
import defaultDate from '../realDate'

export const DateContextProvider: React.FC<{children: ReactNode}> = ({ children }) => {
    const [realDate, setRealDate] = useState(defaultDate)
    const [currentDate, setDate] = useState(realDate)
    return (
        <DateContext.Provider value={{ currentDate, setDate, realDate, setRealDate}}>
            {children}
        </DateContext.Provider>
    )
}