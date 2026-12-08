import { AccessToken, Admin } from "./types"

const baseUrl = import.meta.env.VITE_API_URL

export const login = async (username: string, password: string): Promise<AccessToken> => {
    let res: Response
    try {
        res = await fetch(`${baseUrl}/login`, {
            method: 'POST',
            body: new URLSearchParams({ username, password }),
        })
    } catch {
        throw new Error('Не удалось связаться с сервером')
    }

    if (res.status === 401) throw new Error(`Неверный логин или пароль`)
    if (!res.ok) throw new Error(`Ошибка HTTP: ${res.status}`)

    const data: { access_token: string } = await res.json()
    return data.access_token
}

export const getCurrentAdmin = async (token: string): Promise<Admin | null> => {
    let res: Response
    try {
        res = await fetch(`${baseUrl}/me`, {
            headers: { Authorization: `Bearer ${token}` }
        })
    } catch {
        throw new Error('Не удалось связаться с сервером')
    }

    if (res.status === 401) return null
    if (!res.ok) throw new Error(`Ошибка HTTP: ${res.status}`)

    const admin: Admin = await res.json()
    return admin
}