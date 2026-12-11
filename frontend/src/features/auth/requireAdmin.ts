import { redirect } from "react-router"
import { getCurrentAdmin } from "./api"
import { Admin } from "./types"

export const requireAdmin = async (): Promise<Admin> => {
    const token = localStorage.getItem('token')
    if (!token) throw redirect('/login')

    const admin = await getCurrentAdmin(token)
    if (admin === null) {
        localStorage.removeItem('token')
        throw redirect('/login')
    }
    return admin
}