import { NavLink, Outlet } from "react-router"
import './RootLayout.css'

export const RootLayout = () => {
    return (
        <>
            <nav>
                <NavLink to='/'>Главная</NavLink>
                {
                    localStorage.getItem('token')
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