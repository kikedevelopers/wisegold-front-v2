import { Autocomplete as AutocompleteMUI, InputAdornment, TextField } from '@mui/material'
import { type ComponentProps, type FC, type ReactNode, forwardRef, useMemo } from 'react'
import VirtualizedListbox, { DEFAULT_ITEM_SIZE } from './components/VirtualizedListbox'

type AutocompleteProps = ComponentProps<typeof AutocompleteMUI>

interface VirtualizeConfig {
    enabled?: boolean
    itemSize?: number
}

interface Props extends Pick<AutocompleteProps, "filterOptions" | "renderOption" | "slotProps" | "size" | "value" | "onChange" | "onFocus" | "onBlur" | "id" | "open" | "sx" | "getOptionLabel" | "onInputChange" | "defaultValue" | "disablePortal" | "disabled"> {
    placeholder?: string
    options: readonly unknown[],
    label?: string,
    startAdornment?: ReactNode,
    endAdornment?: ReactNode,
    error?: boolean,
    helperText?: string,
    virtualizeProps?: VirtualizeConfig
}

const Autocomplete: FC<Props> = (props) => {
    const {
        error,
        helperText,
        placeholder,
        options,
        renderOption,
        size,
        value,
        onChange,
        label,
        endAdornment,
        startAdornment,
        getOptionLabel = (option: unknown) => (option as { name: string })?.name ?? '',
        virtualizeProps,
        ...rest
    } = props

    const { enabled: enableVirtualization = false, itemSize = DEFAULT_ITEM_SIZE } = (virtualizeProps || {})

    const ListboxComponent = useMemo(() => {
        if (!enableVirtualization) return undefined

        return forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLElement>>(
            function ListboxWrapper(listboxProps, ref) {
                return <VirtualizedListbox {...listboxProps} ref={ref} itemSize={itemSize} />
            }
        )
    }, [enableVirtualization, itemSize])

    return (
        <AutocompleteMUI
            fullWidth
            disableListWrap={enableVirtualization}
            value={value}
            onChange={onChange}
            size={size}
            freeSolo
            isOptionEqualToValue={(option, value) => {
                const optionId = (option as { id?: string })?.id ?? ""
                const valueId = (value as { id?: string })?.id ?? ""
                return optionId === valueId
            }}
            getOptionLabel={getOptionLabel}
            options={options}
            clearIcon={null}
            renderInput={(params) => (
                <TextField
                    {...params}
                    label={label}
                    placeholder={placeholder}
                    fullWidth
                    error={error}
                    helperText={helperText}
                    InputProps={{
                        ...params.InputProps,
                        startAdornment: <InputAdornment position='start' >
                            {params.InputProps.startAdornment}
                            {startAdornment}
                        </InputAdornment>,
                        endAdornment: <InputAdornment position='end' >
                            {params.InputProps.endAdornment}
                            {endAdornment}
                        </InputAdornment>,
                    }}
                />
            )}
            renderOption={renderOption}
            slots={{
                listbox: ListboxComponent,
            }}
            {...rest}
        />
    )
}

export default Autocomplete