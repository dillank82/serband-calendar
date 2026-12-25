import { render } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { describe, expect, it, vi } from 'vitest'
import { AuthContext } from '../features/auth/context/auth-context'
import { LoginPage } from './LoginPage'

const renderLoginPage = (url: string) => {
    const signOut = vi.fn()
    const router = createMemoryRouter(
        [{ path: '/login', element: <LoginPage /> }],
        { initialEntries: [url] },
    )

    render(
        <AuthContext value={{ isAuthenticated: true, signIn: vi.fn(), signOut }}>
            <RouterProvider router={router} />
        </AuthContext>,
    )

    return { signOut }
}

describe('LoginPage', () => {
    it('signs out when redirected with expired flag', () => {
        const { signOut } = renderLoginPage('/login?expired=1')

        expect(signOut).toHaveBeenCalledTimes(1)
    })

    it('does not sign out when redirected without expired flag', () => {
        const { signOut } = renderLoginPage('/login')

        expect(signOut).not.toHaveBeenCalled()
    })
})