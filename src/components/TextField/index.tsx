import { TextField as MuiTextField, type TextFieldProps } from "@mui/material";
import { type FC } from "react";
import { Controller, type Control } from "react-hook-form";

type Props = TextFieldProps & {
    isControlled?: boolean;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    control?: Control<any>;
    controllerName?: string;
}

const TextField: FC<Props> = ({ isControlled = false, control, controllerName = "", autoComplete = "off", ...props }) => {

    if ((isControlled === false)) {
        return (
            <MuiTextField
                {...props}
                fullWidth
                autoComplete={autoComplete}
                slotProps={{
                    ...props.slotProps,
                    input: {
                        ...props.slotProps?.input,
                        autoComplete: "off",
                    },
                    htmlInput: {
                        ...props.slotProps?.htmlInput,
                        autoComplete: "off",
                    }
                }}
            />
        )
    } else {
        return <Controller
            name={controllerName}
            control={control}
            render={({ field }) => (
                <MuiTextField
                    {...field}
                    {...props}
                    fullWidth
                    autoComplete={autoComplete}
                    slotProps={{
                        ...props.slotProps,
                        input: {
                            ...props.slotProps?.input,
                            autoComplete: "off",
                        },
                        htmlInput: {
                            ...props.slotProps?.htmlInput,
                            autoComplete: ((props.slotProps?.htmlInput || {}).autoComplete || "off"),
                        }
                    }}
                />
            )}
        />
    }
}

export default TextField;
