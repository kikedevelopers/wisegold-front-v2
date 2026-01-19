import { RadioChip } from "@/components/Chip/components/ContentChip"
import { FormControl, FormHelperText, Stack, Typography } from "@mui/material"
import { Controller, type Control } from "react-hook-form"
import investment_experience from "./investment_experience.json"

type InvestmentExperienceOption = typeof investment_experience[number]

interface Props {
    value?: InvestmentExperienceOption | null
    onChange?: (value: InvestmentExperienceOption) => void
    label?: string
    error?: boolean
    helperText?: string
    isControlled?: boolean
    control?: Control<never>
    controllerName?: string
}

const InvestmentExperienceCore = ({
    value,
    onChange,
    label = "Investment experience",
    error,
    helperText,
}: Omit<Props, "isControlled" | "control" | "controllerName">) => {
    const handleSelect = (item: InvestmentExperienceOption) => {
        onChange?.(item)
    }

    return (
        <FormControl error={error} fullWidth>
            {label && (
                <Typography variant="body2" fontWeight="bold" mb={1}>
                    {label}
                </Typography>
            )}
            <Stack direction="row" gap={1.5} flexWrap="wrap">
                {investment_experience.map((item, index) => (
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

const InvestmentExperience = ({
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
            <InvestmentExperienceCore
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
                <InvestmentExperienceCore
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

export default InvestmentExperience
