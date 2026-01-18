import { RadioChip } from "@/components/Chip/components/ContentChip"
import { FormControl, FormHelperText, Stack, Typography } from "@mui/material"
import { Controller, type Control } from "react-hook-form"
import net_worth from "./net_worth.json"

type NetWorthOption = typeof net_worth[number]

interface Props {
    value?: NetWorthOption | null
    onChange?: (value: NetWorthOption) => void
    label?: string
    error?: boolean
    helperText?: string
    isControlled?: boolean
    control?: Control<never>
    controllerName?: string
}

const EstimatedNetWorthCore = ({
    value,
    onChange,
    label = "Aproximate net worth",
    error,
    helperText,
}: Omit<Props, "isControlled" | "control" | "controllerName">) => {
    const handleSelect = (item: NetWorthOption) => {
        onChange?.(item)
    }

    return (
        <FormControl error={error} fullWidth>
            <Typography variant="body2" fontWeight="bold" mb={1}>
                {label}
            </Typography>
            <Stack direction="row" gap={1.5} flexWrap="wrap">
                {net_worth.map((item, index) => (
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

const EstimatedNetWorth = ({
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
            <EstimatedNetWorthCore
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
                <EstimatedNetWorthCore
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

export default EstimatedNetWorth
