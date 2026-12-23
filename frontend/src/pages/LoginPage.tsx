import { useSearchParams } from "react-router"
import { LoginForm } from "../features/auth/LoginForm"
import { useEffect } from "react"
import { useAuth } from "../features/auth/context/auth-context"

export const LoginPage = () => {
    const { signOut } = useAuth()
    const [searchParams] = useSearchParams()
    const expired = searchParams.get('expired') === '1'

    useEffect(() => {
        if (expired) signOut()
    }, [expired, signOut])

    return (
        <LoginForm />
    )
}