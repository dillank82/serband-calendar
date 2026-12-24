import { useActionState } from "react"
import { BaseInput } from "../../components/BaseInput"
import { login } from "./api/api"
import '../../components/error-message.css'
import { useNavigate } from "react-router"
import { useAuth } from "./context/auth-context"

type LoginState = { error: string | null; username: string }

export const LoginForm = () => {
    const navigate = useNavigate()
    const { signIn } = useAuth()

    const [state, formAction, isPending] = useActionState(
        async (_prev: LoginState, formData: FormData): Promise<LoginState> => {
            const username = String(formData.get('username') ?? '')
            const password = String(formData.get('password') ?? '')

            if (!username.trim() || !password) return { error: 'Нужно заполнить все поля', username }
            
            try {
                const token = await login(username, password)
                signIn(token)
                navigate('/admin', { replace: true })
                return { error: null, username }
            } catch (e: unknown) {
                const message = e instanceof Error ? e.message : 'Что-то пошло не так'
                return { error: message, username }
            }
        },
        { error: null, username: '' },
    )

    return (
        <form action={formAction}>
            <BaseInput
                id='login-username-input'
                name='username'
                labelText='Имя пользователя:'
                autoComplete='username'
                autoFocus
                defaultValue={state.username}
            />
            <BaseInput
                id='login-password-input'
                name='password'
                labelText='Пароль:'
                type='password'
                autoComplete='current-password'
            />
            <p role="alert" className="error-message">{state.error}</p>
            <button type="submit" className="submit" disabled={isPending}>{isPending ? 'Авторизация...' : 'Авторизоваться'}</button>
        </form>
    )
}