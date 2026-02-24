import { Box, Typography, styled } from "@mui/material"

export const ErrorContainer = styled(Box)(({ theme }) => ({
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: theme.spacing(6),
    gap: theme.spacing(2),
}))

export const ErrorText = styled(Typography)(({ theme }) => ({
    color: theme.palette.error.main,
    textAlign: "center",
    fontSize: "0.9375rem",
}))
