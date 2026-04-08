import {
    Box,
    Button,
    Drawer,
    IconButton,
    InputBase,
    styled,
    Typography,
} from "@mui/material"

export const StyledDrawer = styled(Drawer)(({ theme }) => ({
    "& .MuiDrawer-paper": {
        width: 480,
        borderRadius: "16px 0 0 16px",
        padding: theme.spacing(3),
        paddingTop: theme.spacing(11), // Add top padding to avoid AppBar
        boxShadow: "-4px 0 24px rgba(0, 0, 0, 0.08)",
        backgroundColor: "#fff",
        marginTop: 0,
        zIndex: 1300, // Above AppBar
    },
    "& .MuiBackdrop-root": {
        backgroundColor: "transparent",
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

export const Badge = styled(Box)(() => ({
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
    padding: "40px 24px",
    textAlign: "center",
    marginBottom: 24,
    backgroundColor: "#fff",
}))

export const StyledInputBase = styled(InputBase)(() => ({
    width: "100%",
    "& .MuiInputBase-input": {
        fontSize: "3rem",
        fontWeight: 600,
        color: "#1f2937",
        textAlign: "center",
        padding: 0,
        "&::placeholder": {
            color: "#d1d5db",
        },
    },
}))

export const PriceFeeContainer = styled(Box)(() => ({
    display: "flex",
    gap: 16,
    marginBottom: 24,
}))

export const InputLabel = styled(Typography)(() => ({
    fontSize: "0.75rem",
    color: "#9ca3af",
    marginBottom: 4,
}))

export const PercentageInputContainer = styled(Box)(() => ({
    flex: 1,
    border: "1px solid #e5e7eb",
    borderRadius: 8,
    padding: "8px 12px",
    display: "flex",
    alignItems: "center",
    gap: 4,
}))

export const PercentageInput = styled(InputBase)(() => ({
    flex: 1,
    "& .MuiInputBase-input": {
        fontSize: "0.875rem",
        fontWeight: 500,
        color: "#374151",
        textAlign: "left",
        padding: 0,
    },
}))

export const PercentageSymbol = styled(Typography)(() => ({
    fontSize: "0.875rem",
    color: "#6b7280",
    fontWeight: 500,
}))

export const CurrencySymbol = styled(Typography)(() => ({
    fontSize: "0.875rem",
    color: "#6b7280",
    fontWeight: 500,
}))

export const SummaryContainer = styled(Box)(() => ({
    borderTop: "1px solid #e5e7eb",
    paddingTop: 24,
    marginBottom: 24,
}))

export const SummaryRow = styled(Box)(() => ({
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
}))

export const SummaryLabel = styled(Typography)(() => ({
    fontSize: "0.875rem",
    color: "#6b7280",
}))

export const SummaryValue = styled(Typography)(() => ({
    fontSize: "0.875rem",
    fontWeight: 500,
    color: "#1f2937",
}))

export const TotalRow = styled(Box)(() => ({
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 12,
    paddingTop: 12,
    borderTop: "1px solid #e5e7eb",
}))

export const TotalLabel = styled(Typography)(() => ({
    fontSize: "0.875rem",
    fontWeight: 600,
    color: "#374151",
}))

export const TotalValue = styled(Typography)(() => ({
    fontSize: "1rem",
    fontWeight: 600,
    color: "#1f2937",
}))

export const SubmitButton = styled(Button)(() => ({
    textTransform: "none",
    borderRadius: 8,
    padding: "10px 20px",
    fontSize: "0.875rem",
    fontWeight: 500,
    backgroundColor: "#1a1a4e",
    color: "#fff",
    boxShadow: "none",
    display: "flex",
    alignItems: "center",
    gap: 6,
    width: "auto",
    minWidth: 160,
    justifyContent: "center",
    margin: "0 auto",
    "&:hover": {
        backgroundColor: "#14143d",
        boxShadow: "none",
    },
    "&:disabled": {
        backgroundColor: "#d1d5db",
        color: "#9ca3af",
    },
}))
