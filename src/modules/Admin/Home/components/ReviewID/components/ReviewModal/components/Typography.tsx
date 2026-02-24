import { Typography, styled } from "@mui/material"

export const HeaderLabel = styled(Typography)(({ theme }) => ({
    fontSize: "0.75rem",
    color: theme.palette.text.secondary,
    textTransform: "none",
    fontWeight: 400,
}))

export const HeaderValue = styled(Typography)(({ theme }) => ({
    fontSize: "0.9375rem",
    fontWeight: 600,
    color: theme.palette.text.primary,
}))

export const InfoLabel = styled(Typography)(({ theme }) => ({
    fontSize: "0.875rem",
    color: theme.palette.text.secondary,
    fontWeight: 400,
}))

export const InfoValue = styled(Typography)(({ theme }) => ({
    fontSize: "0.875rem",
    fontWeight: 500,
    color: theme.palette.text.primary,
}))
