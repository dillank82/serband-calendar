import { FC, useEffect } from "react"
import { useRevalidator, useRouteError } from "react-router"

const DEFAULT_MESSAGE = 'Не удалось загрузить данные. Проверьте соединение и попробуйте ещё раз.'

export const RouteError: FC<{ message?: string }> = ({ message = DEFAULT_MESSAGE }) => {
    const revalidator = useRevalidator()
    const error = useRouteError()

    useEffect(() => {
        console.error(error)
    }, [error])

    return (
        <div role="alert">
            <p>{message}</p>
            <button
                onClick={() => revalidator.revalidate()}
                disabled={revalidator.state === 'loading'}
                type="button"
            >
                Повторить
            </button>
        </div>
    )
}