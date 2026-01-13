import { DatePicker as MuiDatePicker, type DatePickerProps } from "@mui/x-date-pickers"
import type { FC } from "react"
import { Controller, type Control } from "react-hook-form"

type Props = DatePickerProps<boolean> & {
    isControlled?: boolean;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    control?: Control<any>;
    controllerName?: string;
    helperText?: string;
    error?: boolean;
}

const DatePicker: FC<Props> = ({
    isControlled = false,
    control,
    controllerName = "",
    helperText,
    error,
    format = "YYYY-MM-DD",
    ...props
}) => {
    if (isControlled === false) {
        return (
            <MuiDatePicker
                {...props}
                format={format}
                slotProps={{
                    ...props.slotProps,
                    textField: {
                        fullWidth: true,
                        error: error,
                        helperText,
                        ...props.slotProps?.textField,
                    },
                }}
            />
        )
    }

    return (
        <Controller
            name={controllerName}
            control={control}
            render={({ field, fieldState }) => (
                <MuiDatePicker
                    {...props}
                    format={format}
                    value={field.value}
                    onChange={(date) => field.onChange(date)}
                    slotProps={{
                        ...props.slotProps,
                        textField: {
                            fullWidth: true,
                            error: error || fieldState.invalid,
                            helperText: error ? helperText : fieldState.error?.message || helperText,
                            ...props.slotProps?.textField,
                        },
                    }}
                />
            )}
        />
    )
}

export default DatePicker