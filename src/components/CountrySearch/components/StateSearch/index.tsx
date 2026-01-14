import Autocomplete from "@component/Autocomplete"
import { useState, type ComponentProps, type FC } from "react"
import { useStateSearch } from "./hooks/useStateSearch"

type AutocompleteProps = ComponentProps<typeof Autocomplete>
type Props = Omit<AutocompleteProps, "options">

const StateSearch: FC<Props> = ({ label = "State / Province / Department", value = null, onChange, ...props }) => {
    const { states } = useStateSearch()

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
                options={states}
                value={currentValue}
                onChange={handleChange}
            />
        </>
    )
}

export default StateSearch