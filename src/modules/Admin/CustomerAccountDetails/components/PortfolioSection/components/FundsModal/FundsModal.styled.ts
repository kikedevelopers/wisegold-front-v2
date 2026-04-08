import {
    Box,
    Button,
    Dialog,
    IconButton,
    InputBase,
    styled,
} from "@mui/material"

export const StyledDialog = styled(Dialog)(({ theme }) => ({
    "& .MuiDialog-paper": {
        borderRadius: 16,
        padding: theme.spacing(3),
        minWidth: 420,
        maxWidth: 480,
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
    },
}))

export const CloseButton = styled(IconButton)(() => ({
    position: "absolute",
    top: 16,
    right: 16,
    color: "#9ca3af",
    padding: 4,
    "&:hover": {
        color: "#6b7280",
        backgroundColor: "transparent",
    },
}))

export const CurrencyBadge = styled(Box)(() => ({
    position: "absolute",
    top: 12,
    right: 12,
    border: "1px solid #e5e7eb",
    borderRadius: 6,
    padding: "4px 10px",
    fontSize: "0.75rem",
    fontWeight: 500,
    color: "#6b7280",
    backgroundColor: "#fff",
}))

export const AmountInputContainer = styled(Box)(() => ({
    position: "relative",
    border: "1px solid #93c5fd",
    borderRadius: 12,
    padding: "32px 24px",
    textAlign: "center",
    marginBottom: 16,
    backgroundColor: "#fff",
}))

export const StyledInputBase = styled(InputBase)(() => ({
    width: "100%",
    "& .MuiInputBase-input": {
        fontSize: "2.5rem",
        fontWeight: 600,
        color: "#1f2937",
        textAlign: "center",
        padding: 0,
        "&::placeholder": {
            color: "#d1d5db",
        },
    },
}))

export const SubmitButton = styled(Button)(() => ({
    textTransform: "none",
    borderRadius: 10,
    padding: "12px 24px",
    fontSize: "0.9375rem",
    fontWeight: 500,
    backgroundColor: "#1a1a4e",
    color: "#fff",
    boxShadow: "none",
    display: "flex",
    alignItems: "center",
    gap: 8,
    minWidth: 160,
    "&:hover": {
        backgroundColor: "#14143d",
        boxShadow: "none",
    },
    "&:disabled": {
        backgroundColor: "#d1d5db",
        color: "#9ca3af",
    },
}))
