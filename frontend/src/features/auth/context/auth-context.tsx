import { createContext, use } from 'react'

export interface AuthState {
    isAuthenticated: boolean
    signIn: (token: string) => void
    signOut: () => void
}

export const AuthContext = createContext<AuthState | null>(null)

export const useAuth = () => {
    const ctx = use(AuthContext)
    if (ctx === null) throw new Error('useAuth must be used inside AuthProvider')
    return ctx
}