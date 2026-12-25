import { createContext, Dispatch, SetStateAction } from "react";
import { SerbandDate } from "../../../shared/core/SerbandDate";

export interface IDateContext {
    currentDate: SerbandDate
    setDate: Dispatch<SetStateAction<SerbandDate>>
    realDate: SerbandDate
    setRealDate: Dispatch<SetStateAction<SerbandDate>>
}

export const DateContext = createContext<IDateContext | undefined>(undefined)