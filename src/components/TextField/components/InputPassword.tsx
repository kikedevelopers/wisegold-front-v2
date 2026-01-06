import { useState, type FC, type ComponentProps } from "react"
import TextField from ".."
import { Box, IconButton, InputAdornment, Tooltip } from "@mui/material"
import { Eye, EyeClosed } from "lucide-react"

type TextFieldProps = ComponentProps<typeof TextField>

type InputPasswordProps = TextFieldProps

const InputPassword: FC<InputPasswordProps> = ({ ...props }) => {
    const [showPassword, setShowPassword] = useState<boolean>(false)

    return (
        <>
            <TextField
                label="Password"
                type={showPassword ? "text" : "password"}
                fullWidth
                {...props}
                slotProps={{
                    ...props?.slotProps,
                    input: {
                        ...props?.slotProps?.input,
                        endAdornment: (
                            <InputAdornment position="end">
                                <IconButton size="small" onClick={() => setShowPassword(!showPassword)} sx={{
                                    outline: "none",
                                    "& svg": {
                                        color: "grey.400",
                                        strokeWidth: 1.5,
                                        width: 20,
                                        height: 20,
                                    }
                                }}
                                >
                                    <Tooltip title={showPassword ? "Hide Password" : "Show Password"} >
                                        <Box display="flex" alignItems="center" justifyContent="center" >
                                            {showPassword ? <EyeClosed /> : <Eye />}
                                        </Box>
                                    </Tooltip>
                                </IconButton>
                                {props?.slotProps?.input?.endAdornment}
                            </InputAdornment>
                        ),
                    }
                }}
            />
        </>
    )
}

export default InputPassword
