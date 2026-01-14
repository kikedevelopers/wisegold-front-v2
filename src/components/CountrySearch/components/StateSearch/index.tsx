import Autocomplete from "@component/Autocomplete"
import { useState, type ComponentProps, type FC } from "react"
import { useStateSearch } from "./hooks/useStateSearch"
import { Controller, type Control } from "react-hook-form"

type AutocompleteProps = ComponentProps<typeof Autocomplete>
type Props = Omit<AutocompleteProps, "options"> & {
    countryCode?: string
    isControlled?: boolean
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    control?: Control<any>
    controllerName?: string
}

const StateSearch: FC<Props> = ({
    label = "State / Province / Department",
    value = null,
    onChange,
    countryCode,
    isControlled = false,
    control,
    controllerName = "",
    ...props
}) => {
    const { states } = useStateSearch(countryCode)
    const [currentValue, setCurrentValue] = useState(value)

    const isDisabled = !countryCode || countryCode.trim() === ""

    const renderAutocomplete = (fieldValue?: unknown, fieldOnChange?: (value: unknown) => void) => {
        const displayValue = isControlled ? fieldValue : currentValue
        const handleValueChange: AutocompleteProps["onChange"] = (event, option, reason) => {
            if (isControlled && fieldOnChange) {
                fieldOnChange(option)
            } else {
                setCurrentValue(option)
            }
            onChange?.(event, option, reason)
        }

        return (
            <Autocomplete
                {...props}
                label={label}
                options={states}
                value={displayValue}
                onChange={handleValueChange}
                disabled={isDisabled}
            />
        )
    }

    if (isControlled === false) {
        return renderAutocomplete()
    }

    return (
        <Controller
            name={controllerName}
            control={control}
            render={({ field }) => renderAutocomplete(field.value, field.onChange)}
        />
    )
}

export default StateSearch