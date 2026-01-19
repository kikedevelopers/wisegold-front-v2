import { FormControl, FormControlLabel, FormHelperText, Radio, RadioGroup, type RadioGroupProps } from "@mui/material"
import sourceOfFunds from "./source_of_funds.json"
import type { FC } from "react"
import { Controller, type Control } from "react-hook-form"

interface Props extends Omit<RadioGroupProps, "name"> {
    isControlled?: boolean
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    control?: Control<any>
    controllerName?: string
    error?: boolean
    helperText?: string
}

const SourceOfFunds: FC<Props> = ({
    isControlled = false,
    control,
    controllerName = "",
    error,
    helperText,
    ...props
}) => {
    const renderRadioGroup = (fieldValue?: string, fieldOnChange?: (value: string) => void) => (
        <FormControl error={error}>
            <RadioGroup
                row
                name="source_of_funds-group"
                {...props}
                value={fieldValue ?? props.value ?? ""}
                onChange={(e, value) => {
                    if (fieldOnChange) {
                        fieldOnChange(value)
                    }
                    props.onChange?.(e, value)
                }}
            >
                {sourceOfFunds.map((item, index) => (
                    <FormControlLabel
                        key={`${item.value}-${index}`}
                        value={item.value}
                        control={<Radio />}
                        label={item.name}
                    />
                ))}
            </RadioGroup>
            {helperText && (
                <FormHelperText>{helperText}</FormHelperText>
            )}
        </FormControl>
    )

    if (isControlled === false) {
        return renderRadioGroup()
    }

    return (
        <Controller
            name={controllerName}
            control={control}
            render={({ field }) => renderRadioGroup(field.value, field.onChange)}
        />
    )
}

export default SourceOfFunds
