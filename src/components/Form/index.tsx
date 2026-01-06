import { useCallback, type FC, type FormEvent } from "react"

interface FormProps {
    children?: React.ReactNode
    onSubmit?: () => void
    id?: string
    style?: React.CSSProperties
    className?: string
}

const Form: FC<FormProps> = ({ children, onSubmit, id, style, className }) => {

    const HandleSubmit = useCallback((event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        event.stopPropagation()
        if (typeof onSubmit === "function") {
            onSubmit()
        }
    }, [onSubmit])

    return (
        <form id={id} onSubmit={HandleSubmit} style={style} className={className} >
            {children}
        </form>
    )
}

export default Form
