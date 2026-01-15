import PatternFormat from "@component/PatternFormat"
import { InputAdornment, Select, MenuItem, Stack, Typography, Box, type TextFieldProps, FormHelperText } from "@mui/material"
import { useInputNumberPhone, type PhoneNumberValue } from "./hooks/useInputNumberPhone"
import { type FC } from "react"
import { Controller, type Control } from "react-hook-form"

interface Props extends Pick<TextFieldProps, "label" | "placeholder" | "error" | "helperText"> {
    value?: PhoneNumberValue | null
    onChange?: (value: PhoneNumberValue) => void
    isControlled?: boolean
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    control?: Control<any>
    controllerName?: string
}

const selectStyles = {
    border: "none",
    boxShadow: "none",
    "& .MuiOutlinedInput-notchedOutline": {
        border: "none",
        p: 0,
    },
    "& .MuiSelect-select": {
        p: 0,
        pl: .5,
        pr: ({ spacing }: { spacing: (value: number) => string }) => `${spacing(1)} !important`,
    }
}

const menuItemStyles = {
    "& p": {
        fontFamily: "Roboto",
        fontSize: ".875rem",
        fontWeight: "400",
    },
    "& .country_code": {
        color: "grey.500",
    },
}

interface PhoneInputCoreProps extends Pick<Props, "label" | "placeholder" | "error" | "helperText"> {
    value: PhoneNumberValue | null
    onChange: (value: PhoneNumberValue) => void
}

const PhoneInputCore: FC<PhoneInputCoreProps> = ({ value, onChange, label, placeholder, error, helperText }) => {
    const { countryCodes, currentValue, handleChange } = useInputNumberPhone({ value, onChange })

    return (
        <Stack>
            <PatternFormat
                error={error}
                fullWidth
                label={label}
                placeholder={placeholder}
                format="### ### ####"
                value={currentValue.phone}
                onValueChange={({ value }) => handleChange("phone", value)}
                slotProps={{
                    input: {
                        startAdornment: (
                            <InputAdornment position="start" sx={{ m: 0 }}>
                                <Select
                                    value={currentValue.alpha}
                                    IconComponent={() => null}
                                    size="small"
                                    onChange={({ target }) => handleChange("alpha", target.value)}
                                    sx={selectStyles}
                                    renderValue={(selected) => {
                                        const country = countryCodes.find((c) => c?.alpha === selected)

                                        if (country) {
                                            return (
                                                <Stack direction="row" alignItems="center" position="relative" top={.5}>
                                                    <img src={country.flag} alt={country.alpha} width={20} height={13} />
                                                    <Box component="span" ml={1} display="inline-flex" alignItems="center">
                                                        (+{country.calling_code})
                                                    </Box>
                                                </Stack>
                                            )
                                        }

                                        return (
                                            <Box component="span">Select a country</Box>
                                        )
                                    }}
                                >
                                    {countryCodes.map((item) => (
                                        <MenuItem value={item?.alpha} key={item?.alpha}>
                                            <Stack direction="row" alignItems="center" spacing={1} width="100%" sx={menuItemStyles}>
                                                <Stack direction="row" alignItems="center" spacing={1}>
                                                    <img src={item?.flag} alt={item?.name} width={20} height={13} />
                                                    <Typography className="country_name">{item?.name}</Typography>
                                                    <Typography className="country_code">(+{item?.calling_code})</Typography>
                                                </Stack>
                                            </Stack>
                                        </MenuItem>
                                    ))}
                                </Select>
                            </InputAdornment>
                        )
                    }
                }}
            />
            {helperText && (
                <FormHelperText error={error}>
                    {helperText}
                </FormHelperText>
            )}
        </Stack>
    )
}

const InputPhoneNumber: FC<Props> = ({
    value = null,
    onChange,
    label,
    placeholder,
    error,
    helperText,
    isControlled = false,
    control,
    controllerName = "",
}) => {
    if (isControlled === false) {
        return (
            <PhoneInputCore
                value={value}
                onChange={(newValue) => onChange?.(newValue)}
                label={label}
                placeholder={placeholder}
                error={error}
                helperText={helperText}
            />
        )
    }

    return (
        <Controller
            name={controllerName}
            control={control}
            render={({ field }) => (
                <PhoneInputCore
                    value={field.value}
                    onChange={field.onChange}
                    label={label}
                    placeholder={placeholder}
                    error={error}
                    helperText={helperText}
                />
            )}
        />
    )
}

export default InputPhoneNumber