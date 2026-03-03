import { Box, Typography, Paper, styled } from "@mui/material"

export const SectionTitle = styled(Typography)(({ theme }) => ({
    fontSize: "0.75rem",
    fontWeight: 500,
    color: theme.palette.text.secondary,
    textTransform: "uppercase",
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
                textTransform: "uppercase",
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
