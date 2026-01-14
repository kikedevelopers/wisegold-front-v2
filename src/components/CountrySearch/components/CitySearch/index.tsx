import CreatableAutocomplete from "@component/Autocomplete/components/CreatableAutocomplete"
import { useState, type ComponentProps, type FC } from "react"
import { useCitySearch } from "./hooks/useCitySearch"
import { Controller, type Control } from "react-hook-form"

type CreatableAutocompleteProps = ComponentProps<typeof CreatableAutocomplete>
type Props = Omit<CreatableAutocompleteProps, "options"> & {
    countryCode?: string
    stateCode?: string
    isControlled?: boolean
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    control?: Control<any>
    controllerName?: string
}

const CitySearch: FC<Props> = ({
    label = "City / Municipality",
    value = null,
    onChange,
    countryCode,
    stateCode,
    isControlled = false,
    control,
    controllerName = "",
    ...props
}) => {
    const { cities } = useCitySearch(countryCode, stateCode)
    const [currentValue, setCurrentValue] = useState(value)

    const isDisabled = !countryCode?.trim() || !stateCode?.trim()

    const renderAutocomplete = (fieldValue?: unknown, fieldOnChange?: (value: unknown) => void) => {
        const displayValue = isControlled ? fieldValue : currentValue
        const handleValueChange: CreatableAutocompleteProps["onChange"] = (event, option, reason) => {
            const optionObj = option as { name: string; country_code?: string; state_code?: string } | null

            const isNewCity = optionObj && !optionObj.country_code && !optionObj.state_code
            const finalOption = isNewCity
                ? { name: optionObj.name, country_code: countryCode, state_code: stateCode }
                : option

            if (isControlled && fieldOnChange) {
                fieldOnChange(finalOption)
            } else {
                setCurrentValue(finalOption)
            }
            onChange?.(event, finalOption, reason)
        }

        return (
            <CreatableAutocomplete
                {...props}
                label={label}
                options={cities}
                value={displayValue}
                onChange={handleValueChange}
                disabled={isDisabled}
                createLabel="Add"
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

export default CitySearch