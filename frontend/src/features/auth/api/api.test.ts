import { afterAll, afterEach, describe, expect, it, vi } from "vitest"
import { getCurrentAdmin, login } from "./api"

const fetchMock = vi.fn()
vi.stubGlobal('fetch', fetchMock)

afterEach(() => {
    fetchMock.mockReset()
})

afterAll(() => {
    vi.unstubAllGlobals()
})

describe('login', () => {
    const adminData = { username: 'adminUs', password: 'adminPasswordW' }

    it('returns access token on 200', async () => {
        const testToken = '387qj4thvy570587vym087uyi45ojhggg'

        fetchMock.mockResolvedValueOnce(
            new Response(JSON.stringify({ access_token: testToken }), { status: 200 })
        )

        const token = await login(adminData.username, adminData.password)
        expect(token).toBe(testToken)

        expect(fetchMock).toHaveBeenCalledTimes(1)
        const [fetchUrl, fetchOptions] = fetchMock.mock.calls[0]

        expect(fetchUrl).toContain('/login')
        expect(fetchOptions.method).toBe('POST')
        expect(fetchOptions.body.toString()).toBe(new URLSearchParams(adminData).toString())
    })

    it.each([
        [new TypeError('Failed to fetch')],
        [new DOMException('The operation was aborted', 'AbortError')]
    ])(
        'throws error when no response: %s', async (expectedError) => {
            fetchMock.mockRejectedValueOnce(expectedError)
            await expect(login(adminData.username, adminData.password)).rejects.toThrow('Не удалось связаться с сервером')
        }
    )

    it('throws wrong username or password error on status 401', async () => {
        fetchMock.mockResolvedValueOnce(
            new Response('anything', { status: 401 })
        )
        await expect(login(adminData.username, adminData.password)).rejects.toThrow('Неверный логин или пароль')
    })

    it.each([400, 403, 404, 422, 429, 500, 502, 503, 504])(
        'throws error on other not ok statuses: %i', async (status) => {
            fetchMock.mockResolvedValueOnce(
                new Response('anything', { status })
            )
            await expect(login(adminData.username, adminData.password)).rejects.toThrow(`${status}`)
        }
    )
})

describe('getCurrentAdmin', () => {
    const token = 'randomSTRiiiiiiiiiiiiiiiiing'

    it('returns admin object on 200', async () => {
        const adminData = { id: 2111, username: 'cuuryAdmy' }

        fetchMock.mockResolvedValueOnce(
            new Response(JSON.stringify(adminData))
        )

        const admin = await getCurrentAdmin(token)

        expect(admin).toEqual(adminData)
        expect(fetchMock).toHaveBeenCalledTimes(1)
        const [fetchUrl, fetchOptions] = fetchMock.mock.calls[0]

        expect(fetchUrl).toContain('/me')
        expect(fetchOptions.headers).toHaveProperty('Authorization', `Bearer ${token}`)
    })

    it.each([
        [new TypeError('Failed to fetch')],
        [new DOMException('The operation was aborted', 'AbortError')]
    ])(
        'throws error when no response: %s', async (expectedError) => {
            fetchMock.mockRejectedValueOnce(expectedError)
            await expect(getCurrentAdmin(token)).rejects.toThrow('Не удалось связаться с сервером')
        }
    )

    it('returns null on status 401', async () => {
        fetchMock.mockResolvedValueOnce(
            new Response('anything', { status: 401 })
        )
        const admin = await getCurrentAdmin(token)
        expect(admin).toBeNull()
    })

    it.each([400, 403, 404, 422, 429, 500, 502, 503, 504])(
        'throws error on other not ok statuses: %i', async (status) => {
            fetchMock.mockResolvedValueOnce(
                new Response('anything', { status })
            )
            await expect(getCurrentAdmin(token)).rejects.toThrow(`${status}`)
        }
    )

    it.each([
        { id: 'nine', username: 'correct' },
        { id: '9', username: 'correct' },
        { id: null, username: 'correct' },
        { id: [], username: 'correct' },
        { username: 'correct' },
        { id: 95, username: 111 },
        { id: 95, username: {} },
        { id: 95 },
        {}
    ])(
        'throws error on corrupted response data: %j', async (adminData) => {
            fetchMock.mockResolvedValueOnce(
                new Response(JSON.stringify(adminData), { status: 200 })
            )
            await expect(getCurrentAdmin(token)).rejects.toThrow('Неожиданный ответ сервера')
        }
    )

    it('throws error when 200 response is not JSON', async () => {
        fetchMock.mockResolvedValueOnce(
            new Response('<!doctype html><html>...</html>', {
                status: 200,
                headers: { 'Content-Type': 'text/html' },
            })
        )

        await expect(getCurrentAdmin(token)).rejects.toThrow('non-JSON response')
    })
})