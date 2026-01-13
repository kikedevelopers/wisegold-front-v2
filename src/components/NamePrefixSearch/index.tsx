import { FormControl, FormHelperText, InputLabel, Select, type SelectProps, MenuItem } from "@mui/material"
import prefixes from "./prefix.json"
import type { FC } from "react"
import { nanoid } from 'nanoid'
import { Controller, type Control } from "react-hook-form"

type Props = Omit<SelectProps, 'children'> & {
    isControlled?: boolean;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    control?: Control<any>;
    controllerName?: string;
    helperText?: string;
}

const NamePrefixSearch: FC<Props> = ({
    label = "Prefix",
    value = "",
    isControlled = false,
    control,
    controllerName = "",
    helperText,
    error,
    ...rest
}) => {
    const labelId = nanoid(8)

    if (isControlled === false) {
        return (
            <FormControl fullWidth error={error}>
                <InputLabel id={labelId}>{label}</InputLabel>
                <Select labelId={labelId} value={value} label={label} {...rest} >
                    {prefixes.map((prefix, index) => (
                        <MenuItem key={`${prefix.id}-${index}`} value={prefix.value}>
                            {prefix.name}
                        </MenuItem>
                    ))}
                </Select>
                {helperText && <FormHelperText>{helperText}</FormHelperText>}
            </FormControl>
        )
    }

    return (
        <Controller
            name={controllerName}
            control={control}
            render={({ field, fieldState }) => (
                <FormControl fullWidth error={fieldState.invalid}>
                    <InputLabel id={labelId}>{label}</InputLabel>
                    <Select
                        {...field}
                        labelId={labelId}
                        label={label}
                        {...rest}
                    >
                        {prefixes.map((prefix, index) => (
                            <MenuItem key={`${prefix.id}-${index}`} value={prefix.value}>
                                {prefix.name}
                            </MenuItem>
                        ))}
                    </Select>
                    {fieldState.error?.message && (
                        <FormHelperText>{fieldState.error.message}</FormHelperText>
                    )}
                </FormControl>
            )}
        />
    )
}

export default NamePrefixSearch