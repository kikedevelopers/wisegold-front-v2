import Autocomplete from "@component/Autocomplete"
import { Box, Stack } from "@mui/material"
import { useState, type ComponentProps, type FC } from "react"
import { useGetCountriesOfLibrary, type CountryItem } from "@/hooks/useGetCountriesOfLibrary"
import { Controller, type Control } from "react-hook-form"

type AutocompleteProps = ComponentProps<typeof Autocomplete>
type Props = Omit<AutocompleteProps, "options"> & {
    isControlled?: boolean
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    control?: Control<any>
    controllerName?: string
}

const CountrySearch: FC<Props> = ({
    label = "Select country",
    value = null,
    onChange,
    isControlled = false,
    control,
    controllerName = "",
    ...props
}) => {
    const { countries } = useGetCountriesOfLibrary()
    const [currentValue, setCurrentValue] = useState(value)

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
                options={countries}
                virtualizeProps={{ enabled: true, itemSize: 35 }}
                value={displayValue}
                onChange={handleValueChange}
                startAdornment={displayValue ? <Box width={20} height={20} >
                    <img src={(displayValue as CountryItem).flag} alt={(displayValue as CountryItem).alpha_3} width={"100%"} />
                </Box> : null}
                renderOption={(props, option: unknown) => {
                    const { key, ...rest } = (props || {})
                    const item = option as CountryItem
                    return (
                        <Box {...rest} key={key} component={"li"}>
                            <Stack direction={"row"} alignItems={"center"} spacing={1} height={"100%"} >
                                <img src={item.flag} alt={item.alpha_3} width={20} height={13} />
                                <Box component={"span"} ml={1} display={"inline-flex"} alignItems={"center"} >
                                    {item.name}
                                </Box>
                            </Stack>
                        </Box>
                    )
                }}
                sx={{
                    "& .MuiInputAdornment-positionStart": {
                        marginRight: ({ spacing }) => spacing(.5)
                    },
                    ...props.sx,
                }}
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

export default CountrySearch