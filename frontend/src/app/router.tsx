import { createBrowserRouter } from "react-router";
import { CalendarPage } from "../pages/CalendarPage";
import { LoginPage } from "../pages/LoginPage";

export const router = createBrowserRouter([
    {
        path: '/',
        element: <CalendarPage />,
    },
    {
        path: '/login',
        element: <LoginPage />,
    },
])