import { RadioChip } from "@/components/Chip/components/ContentChip"
import { FormControl, FormHelperText, Stack, Typography } from "@mui/material"
import { Controller, type Control } from "react-hook-form"
import liquid_net_worth from "./liquid_net_worth.json"

interface Props {
    value?: string
    onChange?: (value: string) => void
    label?: string
    error?: boolean
    helperText?: string
    isControlled?: boolean
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    control?: Control<any>
    controllerName?: string
}

const EstimatedLiquidNetWorthCore = ({
    value,
    onChange,
    label = "Aproximate liquid net worth",
    error,
    helperText,
}: Omit<Props, "isControlled" | "control" | "controllerName">) => {
    const handleSelect = (itemValue: string) => {
        onChange?.(itemValue)
    }

    return (
        <FormControl error={error} fullWidth>
            <Typography variant="body2" fontWeight="bold" mb={1}>
                {label}
            </Typography>
            <Stack direction="row" gap={1.5} flexWrap="wrap">
                {liquid_net_worth.map((item, index) => (
                    <RadioChip
                        key={`${item.value}-${index}`}
                        label={item.name}
                        selected={value === item.value}
                        onClick={() => handleSelect(item.value)}
                    />
                ))}
            </Stack>
            {helperText && <FormHelperText>{helperText}</FormHelperText>}
        </FormControl>
    )
}

const EstimatedLiquidNetWorth = ({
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
            <EstimatedLiquidNetWorthCore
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
                <EstimatedLiquidNetWorthCore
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

export default EstimatedLiquidNetWorth
