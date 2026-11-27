import { createBrowserRouter } from "react-router";
import { CalendarPage } from "../pages/calendar";

export const router = createBrowserRouter([
    {
        path: '/',
        element: <CalendarPage />,
    }
])