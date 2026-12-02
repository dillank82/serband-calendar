import { ComponentProps, FC } from "react"
import './error-message.css'

interface BaseInputProps extends ComponentProps<'input'> {
    id: string
    error?: string | null
    labelText: string
    wrapperClassName?: string
}

export const BaseInput: FC<BaseInputProps> = ({ id, labelText, error, wrapperClassName, ...rest }) => {
    return (
        <div className={wrapperClassName}>
            <label htmlFor={id}>{labelText}</label>
            <input
                {...rest}
                id={id}
                aria-describedby={`${id}-alert`}
                aria-invalid={!!error}
            />
            <p role="alert" id={`${id}-alert`} className="error-message">{error}</p>
        </div>
    )
}