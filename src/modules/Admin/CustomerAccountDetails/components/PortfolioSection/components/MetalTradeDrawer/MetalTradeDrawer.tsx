import { CircularProgress, Typography } from "@mui/material"
import { X as CloseIcon, ArrowRight as ArrowForwardIcon } from "lucide-react"
import {
    StyledDrawer,
    CloseButton,
    Badge,
    AmountInputContainer,
    StyledInputBase,
    PriceFeeContainer,
    InputLabel,
    PercentageInputContainer,
    PercentageInput,
    PercentageSymbol,
    CurrencySymbol,
    SummaryContainer,
    SummaryRow,
    SummaryLabel,
    SummaryValue,
    TotalRow,
    TotalLabel,
    TotalValue,
    SubmitButton,
} from "./MetalTradeDrawer.styled"
import { useMetalTradeDrawer } from "./hooks/useMetalTradeDrawer"
import { formatCurrency } from "@util/numbers"

export const MetalTradeDrawer = () => {
    const {
        isOpen,
        isPending,
        displayQuantity,
        displayPrice,
        displayFee,
        subTotal,
        brokerFee,
        total,
        drawerTitle,
        buttonText,
        errors,
        handleClose,
        handleQuantityChange,
        handlePriceChange,
        handleFeeChange,
        onSubmit,
    } = useMetalTradeDrawer()

    const isFormValid = !errors.quantity_oz && !errors.price_oz && !errors.broker_fee_pct
        && displayQuantity !== "" && displayPrice !== ""

    return (
        <StyledDrawer
            open={isOpen}
            onClose={handleClose}
            anchor="right"
            variant="temporary"
        >
            <CloseButton onClick={handleClose} disabled={isPending}>
                <CloseIcon size={18} />
            </CloseButton>

            {/* Title */}
            <div
                style={{
                    fontSize: "1rem",
                    fontWeight: 500,
                    color: "#111827",
                    marginBottom: 24,
                }}
            >
                {drawerTitle}
            </div>

            {/* Amount Input */}
            <AmountInputContainer
                sx={{ borderColor: errors.quantity_oz ? "#ef4444" : "#93c5fd" }}
            >
                <Badge>oz</Badge>
                <StyledInputBase
                    value={displayQuantity}
                    onChange={handleQuantityChange}
                    placeholder="0"
                    disabled={isPending}
                    inputProps={{
                        inputMode: "decimal",
                        "aria-label": "Amount in ounces",
                    }}
                />
            </AmountInputContainer>

            {errors.quantity_oz && (
                <Typography
                    sx={{ fontSize: "0.75rem", color: "#ef4444", textAlign: "center", mt: -2, mb: 2 }}
                >
                    {errors.quantity_oz.message}
                </Typography>
            )}

            {/* Price and Fee Inputs */}
            <PriceFeeContainer>
                <div style={{ flex: 1 }}>
                    <InputLabel>Price</InputLabel>
                    <PercentageInputContainer
                        sx={{ borderColor: errors.price_oz ? "#ef4444" : "#e5e7eb" }}
                    >
                        <CurrencySymbol>$</CurrencySymbol>
                        <PercentageInput
                            value={displayPrice}
                            onChange={handlePriceChange}
                            placeholder="0"
                            disabled={isPending}
                            inputProps={{
                                inputMode: "decimal",
                                "aria-label": "Price in USD",
                            }}
                        />
                    </PercentageInputContainer>
                    {errors.price_oz && (
                        <Typography sx={{ fontSize: "0.7rem", color: "#ef4444", mt: 0.5 }}>
                            {errors.price_oz.message}
                        </Typography>
                    )}
                </div>
                <div style={{ flex: 1 }}>
                    <InputLabel>Fee</InputLabel>
                    <PercentageInputContainer
                        sx={{ borderColor: errors.broker_fee_pct ? "#ef4444" : "#e5e7eb" }}
                    >
                        <PercentageInput
                            value={displayFee}
                            onChange={handleFeeChange}
                            placeholder="0"
                            disabled={isPending}
                            inputProps={{
                                inputMode: "decimal",
                                "aria-label": "Fee percentage",
                            }}
                        />
                        <PercentageSymbol>%</PercentageSymbol>
                    </PercentageInputContainer>
                    {errors.broker_fee_pct && (
                        <Typography sx={{ fontSize: "0.7rem", color: "#ef4444", mt: 0.5 }}>
                            {errors.broker_fee_pct.message}
                        </Typography>
                    )}
                </div>
            </PriceFeeContainer>

            {/* Summary */}
            <SummaryContainer>
                <SummaryRow>
                    <SummaryLabel>Sub Total</SummaryLabel>
                    <SummaryValue>{formatCurrency(subTotal)}</SummaryValue>
                </SummaryRow>
                <SummaryRow>
                    <SummaryLabel>Fee</SummaryLabel>
                    <SummaryValue>{formatCurrency(brokerFee)}</SummaryValue>
                </SummaryRow>
                <TotalRow>
                    <TotalLabel>TOTAL</TotalLabel>
                    <TotalValue>{formatCurrency(total)}</TotalValue>
                </TotalRow>
            </SummaryContainer>

            {/* Submit Button */}
            <SubmitButton
                onClick={onSubmit}
                disabled={!isFormValid || isPending}
                endIcon={
                    isPending ? (
                        <CircularProgress size={16} color="inherit" />
                    ) : (
                        <ArrowForwardIcon size={16} />
                    )
                }
            >
                {buttonText}
            </SubmitButton>
        </StyledDrawer>
    )
}
