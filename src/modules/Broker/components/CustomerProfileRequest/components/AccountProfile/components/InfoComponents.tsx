import { Box, Typography, Paper, styled } from "@mui/material"
import { Controller, type Control } from "react-hook-form"
import TextField from "@component/TextField"
import DatePicker from "@component/DatePicker"
import dayjs from "dayjs"
import type { AccountProfileEditFormData } from "../hooks/useAccountProfileEdit"

export const SectionTitle = styled(Typography)(({ theme }) => ({
    fontSize: "0.85rem",
    fontWeight: 500,
    color: theme.palette.text.secondary,
    letterSpacing: "0.025em",
    marginBottom: theme.spacing(1.5),
}))

export const InfoCard = styled(Paper)(({ theme }) => ({
    borderRadius: theme.spacing(1.5),
    border: `1px solid ${theme.palette.divider}`,
    backgroundColor: theme.palette.background.paper,
    boxShadow: "none",
    overflow: "hidden",
}))

export const HeaderCard = styled(Paper)(({ theme }) => ({
    borderRadius: theme.spacing(1.5),
    border: `1px solid ${theme.palette.divider}`,
    backgroundColor: theme.palette.grey[50],
    boxShadow: "none",
    overflow: "hidden",
}))

interface HeaderFieldProps {
    label: string
    value: string
}

export const HeaderField = ({ label, value }: HeaderFieldProps) => (
    <Box sx={{ flex: 1, px: 2, py: 2 }}>
        <Typography
            sx={{
                color: "text.secondary",
                fontSize: "0.6875rem",
                fontWeight: 400,
                letterSpacing: "0.025em",
                mb: 0.5,
            }}
        >
            {label}
        </Typography>
        <Typography
            sx={{
                color: "text.primary",
                fontSize: "0.9375rem",
                fontWeight: 600,
            }}
        >
            {value}
        </Typography>
    </Box>
)

interface InfoRowProps {
    label: string
    value: string
}

export const InfoRow = ({ label, value }: InfoRowProps) => (
    <Box
        sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            px: 2,
            py: 1.25,
            borderBottom: "1px solid",
            borderColor: "divider",
            "&:last-child": {
                borderBottom: "none",
            },
        }}
    >
        <Typography
            sx={{
                color: "text.secondary",
                fontSize: "0.8125rem",
                fontWeight: 400,
            }}
        >
            {label}
        </Typography>
        <Typography
            sx={{
                color: "text.primary",
                fontSize: "0.8125rem",
                fontWeight: 500,
                textAlign: "right",
            }}
        >
            {value}
        </Typography>
    </Box>
)

interface EditRowProps {
    label: string
    name: keyof AccountProfileEditFormData
    control: Control<AccountProfileEditFormData>
    type?: "text" | "date"
    error?: string
}

export const EditRow = ({ label, name, control, type = "text", error }: EditRowProps) => (
    <Box
        sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            px: 2,
            py: 1,
            borderBottom: "1px solid",
            borderColor: "divider",
            "&:last-child": { borderBottom: "none" },
        }}
    >
        <Typography sx={{ color: "text.secondary", fontSize: "0.8125rem", fontWeight: 400, minWidth: 160 }}>
            {label}
        </Typography>
        <Box sx={{ flex: 1, maxWidth: 260 }}>
            {type === "date" ? (
                <Controller
                    name={name}
                    control={control}
                    render={({ field }) => (
                        <DatePicker
                            label=""
                            value={field.value ? dayjs(field.value) : null}
                            onChange={(date) => field.onChange(date ? date.toISOString() : "")}
                            error={!!error}
                            helperText={error}
                            slotProps={{ textField: { size: "small", fullWidth: true } }}
                        />
                    )}
                />
            ) : (
                <TextField
                    isControlled
                    control={control}
                    controllerName={name}
                    size="small"
                    error={!!error}
                    helperText={error}
                />
            )}
        </Box>
    </Box>
)
