import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { AuthContext } from './auth-context'

const TOKEN_KEY = 'token'

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(
        () => localStorage.getItem(TOKEN_KEY) !== null,
    )

    const signIn = useCallback((token: string) => {
        localStorage.setItem(TOKEN_KEY, token)
        setIsAuthenticated(true)
    }, [])

    const signOut = useCallback(() => {
        localStorage.removeItem(TOKEN_KEY)
        setIsAuthenticated(false)
    }, [])

    const value = useMemo(
        () => ({ isAuthenticated, signIn, signOut }),
        [isAuthenticated, signIn, signOut],
    )

    return <AuthContext value={value}>{children}</AuthContext>
}