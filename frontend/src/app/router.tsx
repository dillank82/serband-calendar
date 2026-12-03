import { createBrowserRouter } from "react-router";
import { CalendarPage } from "../pages/CalendarPage";
import { LoginPage } from "../pages/LoginPage";
import { AdminPage } from "../pages/AdminPage";

export const router = createBrowserRouter([
    {
        path: '/',
        element: <CalendarPage />,
    },
    {
        path: '/login',
        element: <LoginPage />,
    },
    {
        path: '/admin',
        element: <AdminPage />,
    },
])