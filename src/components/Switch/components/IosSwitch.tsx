import { Box, FormControlLabel, FormHelperText, styled, Switch, type SwitchProps, type SxProps } from "@mui/material";
import { type ComponentProps, type FC } from "react";
import { Controller, type Control } from "react-hook-form";

const IOSSwitch = styled((props: SwitchProps) => (
    <Switch focusVisibleClassName=".Mui-focusVisible" disableRipple {...props} />
))(({ theme }) => ({
    width: 42,
    height: 26,
    padding: 0,
    '& .MuiSwitch-switchBase': {
        padding: 0,
        margin: 2,
        transitionDuration: '300ms',
        '&.Mui-checked': {
            transform: 'translateX(16px)',
            color: '#fff',
            '& + .MuiSwitch-track': {
                backgroundColor: theme.palette.brand["blue-700"],
                opacity: 1,
                border: 0,
                ...theme.applyStyles('dark', {
                    backgroundColor: '#2ECA45',
                }),
            },
            '&.Mui-disabled + .MuiSwitch-track': {
                opacity: 0.5,
            },
        },
        '&.Mui-focusVisible .MuiSwitch-thumb': {
            color: '#33cf4d',
            border: '6px solid #fff',
        },
        '&.Mui-disabled .MuiSwitch-thumb': {
            color: theme.palette.grey[100],
            ...theme.applyStyles('dark', {
                color: theme.palette.grey[600],
            }),
        },
        '&.Mui-disabled + .MuiSwitch-track': {
            opacity: 0.7,
            ...theme.applyStyles('dark', {
                opacity: 0.3,
            }),
        },
    },
    '& .MuiSwitch-thumb': {
        boxSizing: 'border-box',
        width: 22,
        height: 22,
    },
    '& .MuiSwitch-track': {
        borderRadius: 26 / 2,
        backgroundColor: '#E9E9EA',
        opacity: 1,
        transition: theme.transitions.create(['background-color'], {
            duration: 500,
        }),
        ...theme.applyStyles('dark', {
            backgroundColor: '#39393D',
        }),
    },
}));

type IOSSwitchProps = ComponentProps<typeof IOSSwitch>

type Props = IOSSwitchProps & {
    fullWidth?: boolean
    variant?: "default" | "descriptive"
    label?: string
    descriptiveSx?: SxProps
    isControlled?: boolean
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    control?: Control<any>
    controllerName?: string
    error?: boolean
    helperText?: string
}

export const IosSwitch: FC<Props> = (props) => {
    const {
        variant = "default",
        label = "",
        descriptiveSx,
        fullWidth = false,
        isControlled = false,
        control,
        controllerName = "",
        error,
        helperText,
        ...rest
    } = props

    const renderSwitch = (checked?: boolean, fieldOnChange?: (checked: boolean) => void) => {
        const switchProps = isControlled
            ? { ...rest, checked: checked ?? false, onChange: (e: React.ChangeEvent<HTMLInputElement>) => fieldOnChange?.(e.target.checked) }
            : rest

        if (variant === "descriptive") {
            return (
                <Box>
                    <FormControlLabel
                        control={<IOSSwitch {...switchProps} />}
                        label={
                            <>
                                {label && (
                                    <Box fontSize={'.875rem'} color={'text.secondary'} fontFamily={"Roboto"} maxWidth={350} sx={descriptiveSx} >
                                        {label}
                                    </Box>
                                )}
                            </>
                        }
                        sx={{
                            width: fullWidth ? "100%" : undefined,
                            border: ({ palette }) => `1px solid ${error ? palette.error.main : palette.divider}`,
                            borderRadius: 1,
                            p: 2,
                            gap: 2,
                            margin: 0,
                        }}
                    />
                    {helperText && (
                        <FormHelperText error={error}>{helperText}</FormHelperText>
                    )}
                </Box>
            )
        } else {
            return (
                <Box>
                    <FormControlLabel
                        sx={{ margin: 0, gap: 1 }}
                        control={<IOSSwitch {...switchProps} />}
                        label={<Box>{label}</Box>}
                    />
                    {helperText && (
                        <FormHelperText error={error}>{helperText}</FormHelperText>
                    )}
                </Box>
            )
        }
    }

    if (isControlled === false) {
        return renderSwitch()
    }

    return (
        <Controller
            name={controllerName}
            control={control}
            render={({ field }) => renderSwitch(field.value, field.onChange)}
        />
    )
}
