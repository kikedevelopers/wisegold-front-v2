import { Box, Typography, CircularProgress } from "@mui/material"
import { X as CloseIcon, ArrowRight as ArrowForwardIcon } from "lucide-react"
import {
    StyledDialog,
    CloseButton,
    CurrencyBadge,
    AmountInputContainer,
    StyledInputBase,
    SubmitButton,
} from "./FundsModal.styled"
import { useFundsModal } from "./hooks/useFundsModal"

export const FundsModal = () => {
    const {
        isOpen,
        currency,
        isPending,
        formattedDisplayAmount,
        amountError,
        getModalTitle,
        getActionText,
        getDescriptionText,
        handleAmountChange,
        handleClose,
        onSubmit,
    } = useFundsModal()

    return (
        <StyledDialog open={isOpen} onClose={handleClose}>
            <CloseButton onClick={handleClose} disabled={isPending}>
                <CloseIcon size={18} />
            </CloseButton>

            <Typography
                sx={{
                    fontSize: "1rem",
                    fontWeight: 500,
                    color: "#111827",
                    mb: 2,
                }}
            >
                {getModalTitle()}
            </Typography>

            <AmountInputContainer
                sx={{
                    borderColor: amountError ? "#ef4444" : "#93c5fd",
                }}
            >
                <CurrencyBadge>{currency}</CurrencyBadge>
                <StyledInputBase
                    value={formattedDisplayAmount}
                    onChange={handleAmountChange}
                    placeholder="$ 0,00"
                    inputProps={{
                        inputMode: "decimal",
                        "aria-label": "Amount",
                    }}
                />
            </AmountInputContainer>

            {amountError && (
                <Typography
                    sx={{
                        fontSize: "0.75rem",
                        color: "#ef4444",
                        textAlign: "center",
                        mb: 1,
                        mt: -1,
                    }}
                >
                    {amountError}
                </Typography>
            )}

            <Typography
                sx={{
                    fontSize: "0.875rem",
                    color: "#6b7280",
                    textAlign: "center",
                    mb: 0.5,
                }}
            >
                {getDescriptionText()}
            </Typography>

            <Box sx={{ textAlign: "center", mb: 3 }}>
                <Typography
                    sx={{
                        fontSize: "0.875rem",
                        color: "#9ca3af",
                        display: "block",
                    }}
                >
                    Exchange
                </Typography>
                <Typography
                    sx={{
                        fontSize: "0.875rem",
                        color: "#9ca3af",
                    }}
                >
                    1{currency} = 1{currency}
                </Typography>
            </Box>

            <Box sx={{ display: "flex", justifyContent: "center" }}>
                <SubmitButton
                    onClick={onSubmit}
                    disabled={!formattedDisplayAmount || isPending}
                    endIcon={
                        isPending ? (
                            <CircularProgress size={16} color="inherit" />
                        ) : (
                            <ArrowForwardIcon size={16} />
                        )
                    }
                >
                    {getActionText()}
                </SubmitButton>
            </Box>
        </StyledDialog>
    )
}
