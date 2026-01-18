import { RadioChip } from "@/components/Chip/components/ContentChip"
import { FormControl, FormHelperText, Stack, Typography } from "@mui/material"
import { Controller, type Control } from "react-hook-form"
import annual_income from "./annual_income.json"

type AnnualIncomeOption = typeof annual_income[number]

interface Props {
    value?: AnnualIncomeOption | null
    onChange?: (value: AnnualIncomeOption) => void
    label?: string
    error?: boolean
    helperText?: string
    isControlled?: boolean
    control?: Control<never>
    controllerName?: string
}

const EstimatedAnnualIncomeCore = ({
    value,
    onChange,
    label = "Aproximate annual income",
    error,
    helperText,
}: Omit<Props, "isControlled" | "control" | "controllerName">) => {
    const handleSelect = (item: AnnualIncomeOption) => {
        onChange?.(item)
    }

    return (
        <FormControl error={error} fullWidth>
            <Typography variant="body2" fontWeight="bold" mb={1}>
                {label}
            </Typography>
            <Stack direction="row" gap={1.5} flexWrap="wrap">
                {annual_income.map((item, index) => (
                    <RadioChip
                        key={`${item.value}-${index}`}
                        label={item.name}
                        selected={value?.value === item.value}
                        onClick={() => handleSelect(item)}
                    />
                ))}
            </Stack>
            {helperText && <FormHelperText>{helperText}</FormHelperText>}
        </FormControl>
    )
}

const EstimatedAnnualIncome = ({
    value,
    onChange,
    label,
    error,
    helperText,
    isControlled = false,
    control,
    controllerName = "",
}: Props) => {
    if (!isControlled) {
        return (
            <EstimatedAnnualIncomeCore
                value={value}
                onChange={onChange}
                label={label}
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
                <EstimatedAnnualIncomeCore
                    value={field.value}
                    onChange={field.onChange}
                    label={label}
                    error={error}
                    helperText={helperText}
                />
            )}
        />
    )
}

export default EstimatedAnnualIncome