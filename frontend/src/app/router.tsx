import { createBrowserRouter } from "react-router";
import { CalendarPage } from "../pages/CalendarPage";
import { LoginPage } from "../pages/LoginPage";
import { AdminPage } from "../pages/AdminPage";
import { RouteError } from "../components/RouteError";
import { requireAdmin } from "../features/auth/require-admin/requireAdmin";
import { RootLayout } from "../components/root-layout/RootLayout";

export const router = createBrowserRouter([
    {
        path: '/',
        element: <RootLayout />,
        children: [
            {
                index: true,
                element: <CalendarPage />,
            },
            {
                path: '/login',
                element: <LoginPage />,
            },
            {
                path: '/admin',
                element: <AdminPage />,
                errorElement: <RouteError />,
                loader: requireAdmin,
            },
        ],
    },
])