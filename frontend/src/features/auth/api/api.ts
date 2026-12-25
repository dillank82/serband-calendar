import { apiUrl } from "../../../config"
import { AccessToken, Admin } from "../types"

export const login = async (username: string, password: string): Promise<AccessToken> => {
    let res: Response
    try {
        res = await fetch(`${apiUrl}/login`, {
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
        res = await fetch(`${apiUrl}/me`, {
            headers: { Authorization: `Bearer ${token}` }
        })
    } catch {
        throw new Error('Не удалось связаться с сервером')
    }

    if (res.status === 401) return null
    if (!res.ok) throw new Error(`Ошибка HTTP: ${res.status}`)

    let admin: Admin
    try {
        admin = await res.json()
    } catch {
        throw new Error(
            'Не удалось получить данные (non-JSON response)'
        )
    }

    if (
        !admin
        || !Number.isInteger(admin.id)
        || !(typeof admin.username === 'string')
    ) throw new Error('Неожиданный ответ сервера')

    return admin
}