import { createBrowserRouter } from "react-router";
import { CalendarPage } from "../pages/CalendarPage";

export const router = createBrowserRouter([
    {
        path: '/',
        element: <CalendarPage />,
    }
])