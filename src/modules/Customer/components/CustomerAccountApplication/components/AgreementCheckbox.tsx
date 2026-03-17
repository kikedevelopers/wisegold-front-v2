import { forwardRef } from "react"
import { Checkbox, FormControlLabel, Typography } from "@mui/material"

interface AgreementCheckboxProps {
    checked: boolean
    onChange: (checked: boolean) => void
    label?: string
    error?: boolean
}

const AgreementCheckbox = forwardRef<HTMLDivElement, AgreementCheckboxProps>(
    ({ checked, onChange, label = "I have read and I DO agree to the terms above.", error = false }, ref) => {
        return (
            <FormControlLabel
                ref={ref}
                control={
                    <Checkbox
                        size="small"
                        checked={checked}
                        onChange={(e) => onChange(e.target.checked)}
                        sx={{
                            color: error ? "error.main" : undefined,
                            "&.Mui-checked": {
                                color: error ? "error.main" : undefined,
                            },
                        }}
                    />
                }
                label={
                    <Typography
                        variant="body2"
                        color={error ? "error" : "text.secondary"}
                    >
                        {label}
                    </Typography>
                }
                sx={{
                    mt: 4,
                    "& .MuiCheckbox-root": {
                        p: 0.5,
                        mr: 0.5,
                    },
                }}
            />
        )
    }
)

AgreementCheckbox.displayName = "AgreementCheckbox"

export default AgreementCheckbox
