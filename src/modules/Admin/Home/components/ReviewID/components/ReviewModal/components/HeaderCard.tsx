import { Box, styled } from "@mui/material"

export const HeaderCard = styled(Box)(({ theme }) => ({
    display: "flex",
    backgroundColor: "#f8f6fc",
    borderRadius: theme.spacing(2),
    border: `1px solid ${theme.palette.divider}`,
    padding: theme.spacing(2.5, 3),
    marginBottom: theme.spacing(2.5),
}))

export const HeaderColumn = styled(Box)({
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: "2px",
})
