import { beforeEach, describe, expect, it, vi } from "vitest";
import { requireAdmin } from "./requireAdmin";
import { getCurrentAdmin } from "../api/api";
import { Admin } from "../types";

vi.mock('./api')

beforeEach(() => {
    vi.resetAllMocks()
    localStorage.clear()
})

describe('requireAdmin', () => {
    const testToken = '235246t4jkjijgto4tg87437th4'

    const expectRedirect = async (params: string = '') => {
        const thrown: Response = await requireAdmin().catch(e => e)

        expect(thrown).toBeInstanceOf(Response)
        expect(thrown.status).toBe(302)
        expect(thrown.headers.get('Location')).toBe(`/login${params}`)
    }

    it('returns admin when gets it by token', async () => {
        const expectedAdmin: Admin = { id: 12, username: 'rapperSonah' }

        vi.mocked(getCurrentAdmin).mockResolvedValueOnce(expectedAdmin)
        localStorage.setItem('token', testToken)

        const admin = await requireAdmin()

        expect(admin).toEqual(expectedAdmin)
        expect(getCurrentAdmin).toHaveBeenCalledTimes(1)
        expect(getCurrentAdmin).toHaveBeenCalledWith(testToken)
    })

    it('throws redirect when no token', async () => {
        vi.mocked(getCurrentAdmin).mockResolvedValueOnce({ id: 1, username: 'admin' })
        await expectRedirect()
        expect(getCurrentAdmin).not.toHaveBeenCalled()
    })

    it('throws redirect with expired parameter when gets null instead of admin', async () => {
        vi.mocked(getCurrentAdmin).mockResolvedValueOnce(null)
        localStorage.setItem('token', testToken)

        await expectRedirect('?expired=1')
    })

    it('rethrows network failure and keeps token', async () => {
        const networkError = new Error('network-error-omg')
        vi.mocked(getCurrentAdmin).mockRejectedValueOnce(networkError)
        localStorage.setItem('token', testToken)

        const thrown = await requireAdmin().catch(e => e)

        expect(thrown).toBe(networkError)
        expect(localStorage.getItem('token')).toBe(testToken)
    })
})