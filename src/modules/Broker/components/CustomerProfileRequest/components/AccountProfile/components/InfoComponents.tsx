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
    padding: theme.spacing(2),
    boxShadow: "none",
}))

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
            py: 0.75,
            borderBottom: "1px solid",
            borderColor: "divider",
            "&:last-child": {
                borderBottom: "none",
            },
        }}
    >
        <Typography
            variant="body2"
            sx={{
                color: "text.secondary",
                fontSize: "0.8125rem",
                fontWeight: 400,
            }}
        >
            {label}
        </Typography>
        <Typography
            variant="body2"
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
