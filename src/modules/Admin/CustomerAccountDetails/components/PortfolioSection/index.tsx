import { Box, Button, Card, CardContent, Typography, styled } from "@mui/material"
import { useMemo } from "react"
import dayjs from "dayjs"
import { formatCurrency as formatCurrencyUtil } from "@util/numbers"
import { FundsModal } from "./components/FundsModal"
import { MetalTradeDrawer } from "./components/MetalTradeDrawer"
import { useFundsModalStore, useMetalTradeStore, type MetalSymbol } from "./store"

const DiamondIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 3h12l4 6-10 13L2 9l4-6z" />
        <path d="M11 3L8 9l4 13 4-13-3-6z" />
        <path d="M2 9h20" />
    </svg>
)

const CubeIcon = ({ type }: { type: "single" | "stacked" | "hexagon" | "diamond" }) => {
    const icons = {
        single: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                <line x1="12" y1="22.08" x2="12" y2="12" />
            </svg>
        ),
        stacked: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
        ),
        hexagon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2l8.66 5v10L12 22l-8.66-5V7L12 2z" />
                <path d="M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" />
            </svg>
        ),
        diamond: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 3h12l4 6-10 13L2 9l4-6z" />
                <path d="M11 3L8 9l4 13 4-13-3-6z" />
                <path d="M2 9h20" />
            </svg>
        ),
    }
    return icons[type] || icons.single
}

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
    accountId: string
    currency?: string
}

const METAL_CONFIG: Record<string, { name: string; iconType: "single" | "stacked" | "hexagon" | "diamond" }> = {
    AU: { name: "Gold", iconType: "single" },
    AG: { name: "Silver", iconType: "stacked" },
    PT: { name: "Platinum", iconType: "hexagon" },
    PD: { name: "Palladium", iconType: "diamond" },
}

export const PortfolioSection = ({
    availableBalance,
    portfolio,
    metalPrices,
    accountId,
    currency = "usd",
}: PortfolioSectionProps) => {
    const { openModal } = useFundsModalStore()
    const { openDrawer } = useMetalTradeStore()

    const displayMetals = useMemo(() => {
        return ["AU", "AG", "PT", "PD"].map((symbol) => {
            const config = METAL_CONFIG[symbol]
            const priceData = metalPrices.find((m) => m.symbol === symbol)
            const holding = portfolio.find((p) => p.symbol === symbol)

            return {
                symbol,
                name: config.name,
                iconType: config.iconType,
                price: priceData?.price || 0,
                timestamp: priceData?.timestamp || dayjs().toISOString(),
                holding: holding?.total_ounces || 0,
            }
        })
    }, [metalPrices, portfolio])

    const handleDepositClick = () => {
        openModal("deposit", accountId, currency.toUpperCase())
    }

    const handleWithdrawalClick = () => {
        openModal("withdrawal", accountId, currency.toUpperCase())
    }

    return (
        <>
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 4,
                    py: 4,
                    px: 2,
                    borderBottom: "1px solid",
                    borderBottomColor: "#e5e7eb",
                }}
            >
                <Box>
                    <Typography
                        sx={{
                            fontSize: "1rem",
                            color: "#6b7280",
                            letterSpacing: "0.05em",
                            lineHeight: 1.5,
                        }}
                    >
                        Available Balance
                    </Typography>
                    <Typography
                        sx={{
                            fontSize: "2.8rem",
                            fontWeight: 600,
                            color: "#1a1a4e",
                            mt: 0.5,
                            lineHeight: 1.2,
                        }}
                    >
                        {formatCurrencyUtil(availableBalance, currency.toUpperCase())}
                    </Typography>
                    <Box sx={{ display: "flex", gap: 1.5, mt: 2.5 }}>
                        <ActionButton variant="contained" onClick={handleDepositClick}>
                            Deposit
                            <DiamondIcon />
                        </ActionButton>
                        <ActionButton variant="outlined" onClick={handleWithdrawalClick}>
                            Withdrawal
                            <DiamondIcon />
                        </ActionButton>
                    </Box>
                </Box>

                <Box>
                    <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 1, gap: 2 }}>
                        <Button
                            sx={{
                                fontSize: "0.75rem",
                                color: "#374151",
                                fontWeight: 500,
                                textTransform: "none",
                                padding: 0,
                                minWidth: "auto",
                                lineHeight: 1.5,
                                letterSpacing: "0.02em",
                                "&:hover": {
                                    backgroundColor: "transparent",
                                    textDecoration: "underline",
                                },
                            }}
                        >
                            Spot
                        </Button>
                        <Button
                            sx={{
                                fontSize: "0.75rem",
                                color: "#9ca3af",
                                fontWeight: 400,
                                textTransform: "none",
                                padding: 0,
                                minWidth: "auto",
                                lineHeight: 1.5,
                                letterSpacing: "0.02em",
                                "&:hover": {
                                    backgroundColor: "transparent",
                                    textDecoration: "underline",
                                },
                            }}
                        >
                            Closing
                        </Button>
                    </Box>
                    <Box
                        sx={{
                            display: "flex",
                            gap: 0,
                            border: "1.5px solid",
                            borderColor: "#93c5fd",
                            borderRadius: 3,
                            overflow: "hidden",
                            bgcolor: "#fff",
                        }}
                    >
                        {displayMetals.map((metal, index) => (
                            <Card
                                key={metal.symbol}
                                sx={{
                                    width: 180,
                                    boxShadow: "none",
                                    borderRadius: 0,
                                    borderRight:
                                        index < displayMetals.length - 1 ? "1px solid" : "none",
                                    borderColor: "#93c5fd",
                                    bgcolor: "transparent",
                                }}
                            >
                                <CardContent sx={{ p: 3, "&:last-child": { pb: 3 }, textAlign: "center" }}>
                                    <Box sx={{ display: "flex", justifyContent: "center", mb: 1.5 }}>
                                        <CubeIcon type={metal.iconType} />
                                    </Box>
                                    <Typography
                                        sx={{
                                            fontSize: "1rem",
                                            fontWeight: 600,
                                            color: "#111827",
                                            mb: 1,
                                        }}
                                    >
                                        {metal.name}
                                    </Typography>
                                    <Typography
                                        sx={{
                                            fontSize: "1.25rem",
                                            fontWeight: 600,
                                            color: "#6b7280",
                                            mb: 1,
                                        }}
                                    >
                                        {formatCurrencyUtil(metal.price)}
                                    </Typography>
                                    <Typography
                                        sx={{
                                            fontSize: "0.625rem",
                                            color: "#9ca3af",
                                            display: "block",
                                            mb: 2,
                                            letterSpacing: "0.02em",
                                        }}
                                    >
                                        {dayjs(metal.timestamp).format("YYYY-MM-DD HH:mm A")}
                                    </Typography>
                                    <Box sx={{ display: "flex", gap: 1.5, justifyContent: "center" }}>
                                        <Button
                                            variant="outlined"
                                            size="small"
                                            onClick={() => openDrawer("sell", metal.symbol as MetalSymbol, accountId, metal.price)}
                                            sx={{
                                                borderColor: "#d1d5db",
                                                color: "#374151",
                                                textTransform: "none",
                                                fontSize: "0.75rem",
                                                px: 2.5,
                                                py: 0.75,
                                                minWidth: 60,
                                                borderRadius: 2,
                                                fontWeight: 500,
                                                "&:hover": {
                                                    borderColor: "#9ca3af",
                                                    bgcolor: "#f9fafb",
                                                },
                                            }}
                                        >
                                            Sell
                                        </Button>
                                        <Button
                                            variant="outlined"
                                            size="small"
                                            onClick={() => openDrawer("buy", metal.symbol as MetalSymbol, accountId, metal.price)}
                                            sx={{
                                                borderColor: "#d1d5db",
                                                color: "#374151",
                                                textTransform: "none",
                                                fontSize: "0.75rem",
                                                px: 2.5,
                                                py: 0.75,
                                                minWidth: 60,
                                                borderRadius: 2,
                                                fontWeight: 500,
                                                "&:hover": {
                                                    borderColor: "#9ca3af",
                                                    bgcolor: "#f9fafb",
                                                },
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
            </Box>
            <FundsModal />
            <MetalTradeDrawer />
        </>
    )
}
