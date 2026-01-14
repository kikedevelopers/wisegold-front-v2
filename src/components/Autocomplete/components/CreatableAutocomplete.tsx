import { createFilterOptions } from '@mui/material'
import { type ComponentProps, type FC } from 'react'
import Autocomplete from '../index'

type AutocompleteProps = ComponentProps<typeof Autocomplete>

interface OptionType {
    name: string
    inputValue?: string
    code?: string
    country_code?: string
    state_code?: string
}

interface Props extends Omit<AutocompleteProps, "options" | "filterOptions" | "getOptionLabel"> {
    options: readonly OptionType[]
    createLabel?: string
}

const filter = createFilterOptions<OptionType>()

const CreatableAutocomplete: FC<Props> = (props) => {
    const {
        options,
        onChange,
        createLabel = "Add",
        ...rest
    } = props

    return (
        <Autocomplete
            {...rest}
            options={options}
            onChange={(event, newValue, reason, details) => {
                if (typeof newValue === 'string') {
                    onChange?.(event, { name: newValue }, reason, details)
                } else if (newValue && (newValue as OptionType).inputValue) {
                    onChange?.(event, { name: (newValue as OptionType).inputValue! }, reason, details)
                } else {
                    onChange?.(event, newValue, reason, details)
                }
            }}
            filterOptions={(options, params) => {
                const filtered = filter(options as OptionType[], params)

                const { inputValue } = params
                const isExisting = (options as OptionType[]).some((option) => inputValue === option.name)
                if (inputValue !== '' && !isExisting) {
                    filtered.push({
                        inputValue,
                        name: `${createLabel} "${inputValue}"`,
                    })
                }

                return filtered
            }}
            getOptionLabel={(option) => {
                if (typeof option === 'string') {
                    return option
                }
                if ((option as OptionType).inputValue) {
                    return (option as OptionType).inputValue!
                }
                return (option as OptionType).name ?? ''
            }}
            renderOption={(props, option) => {
                const { key, ...rest } = props
                return <li key={key} {...rest}>{(option as OptionType).name}</li>
            }}
        />
    )
}

export default CreatableAutocomplete
