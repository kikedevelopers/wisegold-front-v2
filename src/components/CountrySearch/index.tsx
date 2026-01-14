import Autocomplete from "@component/Autocomplete"
import { Box, Stack } from "@mui/material"
import { useState, type ComponentProps, type FC } from "react"
import { useGetCountriesOfLibrary, type CountryItem } from "@/hooks/useGetCountriesOfLibrary"

type AutocompleteProps = ComponentProps<typeof Autocomplete>
type Props = Omit<AutocompleteProps, "options">

const CountrySearch: FC<Props> = ({ label = "Select country", value = null, onChange, ...props }) => {
    const { countries } = useGetCountriesOfLibrary()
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
                options={countries}
                virtualizeProps={{ enabled: true, itemSize: 35 }}
                value={currentValue}
                onChange={handleChange}
                startAdornment={currentValue ? <Box width={20} height={20} >
                    <img src={(currentValue as CountryItem).flag} alt={(currentValue as CountryItem).alpha_3} width={"100%"} />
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
                    }
                }}
            />
        </>
    )
}

export default CountrySearch