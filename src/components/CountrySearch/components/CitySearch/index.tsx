import Autocomplete from "@component/Autocomplete"
import { useState, type ComponentProps, type FC } from "react"
import { useCitySearch } from "./hooks/useCitySearch"

type AutocompleteProps = ComponentProps<typeof Autocomplete>
type Props = Omit<AutocompleteProps, "options">

const CitySearch: FC<Props> = ({ label = "City / Municipality", value = null, onChange, ...props }) => {
    const { cities } = useCitySearch()

    const [currentValue, setCurrentValue] = useState(value)

    const handleChange: AutocompleteProps["onChange"] = (event, option, reason) => {
        setCurrentValue(option)
        onChange?.(event, option, reason)
    }

    return (
        <>
            <Autocomplete
                {...props}
                label={label}
                options={cities}
                value={currentValue}
                onChange={handleChange}
            />
        </>
    )
}

export default CitySearch