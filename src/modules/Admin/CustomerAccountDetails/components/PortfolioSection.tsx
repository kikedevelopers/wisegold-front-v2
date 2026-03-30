import { Box, Button, Card, CardContent, Typography, styled } from "@mui/material"
import { useMemo } from "react"

const DiamondIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 3h12l4 6-10 13L2 9l4-6z" />
        <path d="M11 3L8 9l4 13 4-13-3-6z" />
        <path d="M2 9h20" />
    </svg>
)

interface ActionButtonProps {
    variant?: "contained" | "outlined"
}

const ActionButton = styled(Button, {
    shouldForwardProp: (prop) => prop !== "variant",
})<ActionButtonProps>(({ variant = "contained" }) => ({
    textTransform: "none",
    borderRadius: 8,
    padding: "10px 20px",
    fontSize: "0.875rem",
    fontWeight: 500,
    display: "flex",
    alignItems: "center",
    gap: 8,
    ...(variant === "contained" && {
        backgroundColor: "#1a1a4e",
        color: "#fff",
        boxShadow: "none",
        "&:hover": {
            backgroundColor: "#14143d",
            boxShadow: "none",
        },
    }),
    ...(variant === "outlined" && {
        backgroundColor: "transparent",
        color: "#1a1a4e",
        border: "1.5px solid #1a1a4e",
        "&:hover": {
            backgroundColor: "rgba(26, 26, 78, 0.04)",
            border: "1.5px solid #1a1a4e",
        },
    }),
}))

interface PortfolioItem {
    symbol: string
    total_ounces?: number
    total?: number
    cost: number
}

interface MetalPrice {
    symbol: string
    name: string
    price: number
    timestamp: string
}

interface PortfolioSectionProps {
    availableBalance: number
    portfolio: PortfolioItem[]
    metalPrices: MetalPrice[]
    currency?: string
}

const METAL_CONFIG: Record<string, { name: string; icon: string }> = {
    AU: { name: "Gold", icon: "🏅" },
    AG: { name: "Silver", icon: "🥈" },
    PT: { name: "Platinum", icon: "⚪" },
    PD: { name: "Palladium", icon: "⚫" },
}

const formatCurrency = (value: number, currency: string = "usd"): string => {
    const formatted = new Intl.NumberFormat("de-DE", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(value)
    return `$ ${formatted} ${currency.toLowerCase()}`
}

export const PortfolioSection = ({
    availableBalance,
    portfolio,
    metalPrices,
    currency = "usd",
}: PortfolioSectionProps) => {
    const displayMetals = useMemo(() => {
        return ["AU", "AG", "PT", "PD"].map((symbol) => {
            const config = METAL_CONFIG[symbol]
            const priceData = metalPrices.find((m) => m.symbol === symbol)
            const holding = portfolio.find((p) => p.symbol === symbol)

            return {
                symbol,
                name: config.name,
                icon: config.icon,
                price: priceData?.price || 0,
                timestamp: priceData?.timestamp || new Date().toISOString(),
                holding: holding?.total_ounces || 0,
            }
        })
    }, [metalPrices, portfolio])

    return (
        <Box
            sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: 4,
                py: 4,
                px: 2,
            }}
        >
            <Box>
                <Typography
                    sx={{
                        fontSize: "0.75rem",
                        color: "#6b7280",
                        letterSpacing: "0.05em",
                        lineHeight: 1.5,
                    }}
                >
                    Available Balance
                </Typography>
                <Typography
                    sx={{
                        fontSize: "1.75rem",
                        fontWeight: 600,
                        color: "#1a1a4e",
                        mt: 0.5,
                        lineHeight: 1.2,
                    }}
                >
                    {formatCurrency(availableBalance, currency)}
                </Typography>
                <Box sx={{ display: "flex", gap: 1.5, mt: 2.5 }}>
                    <ActionButton variant="contained">
                        Deposit
                        <DiamondIcon />
                    </ActionButton>
                    <ActionButton variant="outlined">
                        Withdrawal
                        <DiamondIcon />
                    </ActionButton>
                </Box>
            </Box>

            <Box
                sx={{
                    display: "flex",
                    gap: 0,
                    border: "1px solid",
                    borderColor: "divider",
                    borderRadius: 2,
                    overflow: "hidden",
                }}
            >
                {displayMetals.map((metal, index) => (
                    <Card
                        key={metal.symbol}
                        sx={{
                            minWidth: 140,
                            boxShadow: "none",
                            borderRadius: 0,
                            borderRight:
                                index < displayMetals.length - 1 ? "1px solid" : "none",
                            borderColor: "divider",
                            bgcolor: "background.paper",
                        }}
                    >
                        <CardContent sx={{ p: 2, "&:last-child": { pb: 2 }, textAlign: "center" }}>
                            <Typography
                                variant="h4"
                                component="span"
                                sx={{ fontSize: "1.5rem", display: "block", mb: 0.5 }}
                            >
                                {metal.icon}
                            </Typography>
                            <Typography
                                variant="subtitle2"
                                sx={{
                                    fontWeight: 600,
                                    textTransform: "capitalize",
                                    mb: 0.5,
                                }}
                            >
                                {metal.name}
                            </Typography>
                            <Typography
                                variant="body2"
                                sx={{
                                    fontWeight: 500,
                                    color: "text.primary",
                                    mb: 0.5,
                                }}
                            >
                                {formatCurrency(metal.price)}
                            </Typography>
                            <Typography
                                variant="caption"
                                color="text.secondary"
                                sx={{ display: "block", mb: 1.5, fontSize: "0.65rem" }}
                            >
                                {new Date(metal.timestamp).toLocaleString("en-US", {
                                    year: "numeric",
                                    month: "2-digit",
                                    day: "2-digit",
                                    hour: "2-digit",
                                    minute: "2-digit",
                                })}
                            </Typography>
                            <Box sx={{ display: "flex", gap: 1, justifyContent: "center" }}>
                                <Button
                                    variant="outlined"
                                    size="small"
                                    sx={{
                                        borderColor: "grey.400",
                                        color: "text.primary",
                                        textTransform: "none",
                                        fontSize: "0.7rem",
                                        px: 1.5,
                                        py: 0.5,
                                        minWidth: "auto",
                                        borderRadius: 1,
                                    }}
                                >
                                    Sell
                                </Button>
                                <Button
                                    variant="outlined"
                                    size="small"
                                    sx={{
                                        borderColor: "grey.400",
                                        color: "text.primary",
                                        textTransform: "none",
                                        fontSize: "0.7rem",
                                        px: 1.5,
                                        py: 0.5,
                                        minWidth: "auto",
                                        borderRadius: 1,
                                    }}
                                >
                                    Buy
                                </Button>
                            </Box>
                        </CardContent>
                    </Card>
                ))}
            </Box>
        </Box>
    )
}
