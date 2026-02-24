import { Box, Button, styled } from "@mui/material"

export const ActionsContainer = styled(Box)(({ theme }) => ({
    display: "flex",
    gap: theme.spacing(1.5),
    paddingTop: theme.spacing(1),
}))

export const ApproveButton = styled(Button)(({ theme }) => ({
    flex: 1,
    borderRadius: theme.spacing(1.5),
    textTransform: "none",
    fontWeight: 500,
    fontSize: "0.875rem",
    padding: theme.spacing(1.25, 2),
    backgroundColor: "#f0fdf4",
    color: "#16a34a",
    border: "1px solid #86efac",
    gap: theme.spacing(0.75),
    "&:hover": {
        backgroundColor: "#dcfce7",
        borderColor: "#4ade80",
    },
}))

export const DeclineButton = styled(Button)(({ theme }) => ({
    flex: 1,
    borderRadius: theme.spacing(1.5),
    textTransform: "none",
    fontWeight: 500,
    fontSize: "0.875rem",
    padding: theme.spacing(1.25, 2),
    backgroundColor: "#fff7ed",
    color: "#ea580c",
    border: "1px solid #fdba74",
    gap: theme.spacing(0.75),
    "&:hover": {
        backgroundColor: "#ffedd5",
        borderColor: "#fb923c",
    },
}))

export const RejectButton = styled(Button)(({ theme }) => ({
    flex: 1,
    borderRadius: theme.spacing(1.5),
    textTransform: "none",
    fontWeight: 500,
    fontSize: "0.875rem",
    padding: theme.spacing(1.25, 2),
    backgroundColor: "#fef2f2",
    color: "#dc2626",
    border: "1px solid #fca5a5",
    gap: theme.spacing(0.75),
    "&:hover": {
        backgroundColor: "#fee2e2",
        borderColor: "#f87171",
    },
}))
