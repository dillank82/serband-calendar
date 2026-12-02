export const login = async (username: string, password: string) => {
    let res: Response
    try {
        res = await fetch(`${import.meta.env.VITE_API_URL}/auth/login`, {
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