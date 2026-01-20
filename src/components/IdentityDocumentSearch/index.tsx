import { type FC } from "react"
import { Controller, type Control } from "react-hook-form"
import Autocomplete from "@component/Autocomplete"
import identityDocuments from "./identity_documents.json"

interface IdentityDocument {
    prefix: string
    name: string
    value: string
}

interface Props {
    label?: string
    placeholder?: string
    value?: IdentityDocument | null
    onChange?: (value: IdentityDocument | null) => void
    error?: boolean
    helperText?: string
    isControlled?: boolean
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    control?: Control<any>
    controllerName?: string
    disabled?: boolean
}

const IdentityDocumentSearch: FC<Props> = ({
    label = "Document Type",
    placeholder,
    value = null,
    onChange,
    error,
    helperText,
    isControlled = false,
    control,
    controllerName = "",
    disabled = false,
}) => {
    const options = identityDocuments as IdentityDocument[]

    const handleChange = (_: unknown, newValue: unknown) => {
        onChange?.(newValue as IdentityDocument | null)
    }

    if (isControlled === false) {
        return (
            <Autocomplete
                label={label}
                placeholder={placeholder}
                options={options}
                value={value}
                onChange={handleChange}
                error={error}
                helperText={helperText}
                disabled={disabled}
                getOptionLabel={(option) => (option as IdentityDocument)?.name ?? ""}
                renderOption={(props, option) => {
                    const doc = option as IdentityDocument
                    return (
                        <li {...props} key={doc.value}>
                            <strong>{doc.prefix}</strong>&nbsp;-&nbsp;{doc.name}
                        </li>
                    )
                }}
            />
        )
    }

    return (
        <Controller
            name={controllerName}
            control={control}
            render={({ field, fieldState }) => (
                <Autocomplete
                    label={label}
                    placeholder={placeholder}
                    options={options}
                    value={field.value}
                    onChange={(_, newValue) => field.onChange(newValue)}
                    error={error || fieldState.invalid}
                    helperText={error ? helperText : fieldState.error?.message || helperText}
                    disabled={disabled}
                    getOptionLabel={(option) => (option as IdentityDocument)?.name ?? ""}
                    renderOption={(props, option) => {
                        const doc = option as IdentityDocument
                        return (
                            <li {...props} key={doc.value}>
                                <strong>{doc.prefix}</strong>&nbsp;-&nbsp;{doc.name}
                            </li>
                        )
                    }}
                />
            )}
        />
    )
}

export default IdentityDocumentSearch
