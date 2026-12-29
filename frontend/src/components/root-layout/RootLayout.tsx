import { NavLink, Outlet } from "react-router"
import './RootLayout.css'
import { useAuth } from "../../features/auth/context/auth-context"

export const RootLayout = () => {
    const { isAuthenticated } = useAuth()
    return (
        <>
            <nav>
                <NavLink to='/'>Главная</NavLink>
                {
                    isAuthenticated
                        ? <NavLink to='/admin'>Админ-панель</NavLink>
                        : <NavLink to='/login'>Войти</NavLink>
                }
            </nav>
            <main>
                <Outlet />
            </main>
        </>
    )
}