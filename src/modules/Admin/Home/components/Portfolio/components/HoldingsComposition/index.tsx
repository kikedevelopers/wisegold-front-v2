import { type FC } from "react"
import { Card, CardContent, Typography, Box, LinearProgress, Stack } from "@mui/material"
import { styled } from "@mui/material/styles"

interface HoldingsCompositionProps {
    holdings: {
        AU: number
        AG: number
        PT: number
        PD: number
        USD: number
    }
    prices: {
        AU: number
        AG: number
        PT: number
        PD: number
    }
}

const StyledLinearProgress = styled(LinearProgress)(({ theme }) => ({
    height: 20,
    borderRadius: 4,
    backgroundColor: theme.palette.grey[100],
    "& .MuiLinearProgress-bar": {
        borderRadius: 4,
    },
}))

interface CompositionItemProps {
    label: string
    percentage: number
    color: string
}

const CompositionItem: FC<CompositionItemProps> = ({ label, percentage, color }) => (
    <Stack direction="row" spacing={2} alignItems="center" sx={{ width: "100%" }}>
        <Box sx={{ minWidth: 110 }}>
            <Typography variant="body2" fontSize="0.875rem" fontWeight={500}>
                {percentage}% {label}
            </Typography>
        </Box>
        <Box sx={{ flex: 1, width: "100%" }}>
            <StyledLinearProgress
                variant="determinate"
                value={percentage}
                sx={{
                    width: "100%",
                    transform: "scaleX(-1)",
                    "& .MuiLinearProgress-bar": {
                        backgroundColor: color,
                    },
                }}
            />
        </Box>
    </Stack>
)

const HoldingsComposition: FC<HoldingsCompositionProps> = ({ holdings, prices }) => {
    const marketValues = {
        gold: holdings.AU * prices.AU,
        silver: holdings.AG * prices.AG,
        platinum: holdings.PT * prices.PT,
        palladium: holdings.PD * prices.PD,
        cash: holdings.USD,
    }

    const totalValue = Object.values(marketValues).reduce((sum, val) => sum + val, 0)

    const compositionData = [
        {
            label: "Gold",
            percentage: totalValue > 0 ? Math.round((marketValues.gold / totalValue) * 100) : 0,
            color: "#FFC107",
        },
        {
            label: "Silver",
            percentage: totalValue > 0 ? Math.round((marketValues.silver / totalValue) * 100) : 0,
            color: "#9E9E9E",
        },
        {
            label: "Platinum",
            percentage: totalValue > 0 ? Math.round((marketValues.platinum / totalValue) * 100) : 0,
            color: "#E0E0E0",
        },
        {
            label: "Palladium",
            percentage: totalValue > 0 ? Math.round((marketValues.palladium / totalValue) * 100) : 0,
            color: "#BDBDBD",
        },
        {
            label: "Cash USD",
            percentage: totalValue > 0 ? Math.round((marketValues.cash / totalValue) * 100) : 0,
            color: "#4CAF50",
        },
    ]

    return (
        <Card variant="outlined" sx={{ overflow: "hidden", borderRadius: 2, height: "100%" }}>
            <CardContent sx={{ padding: 3 }}>
                <Typography variant="h6" fontWeight={600} fontSize="1rem" gutterBottom>
                    Holdings Composition
                </Typography>
                <Typography variant="body2" fontSize="0.75rem" color="text.secondary" gutterBottom>
                    Share of Market Value of Account
                </Typography>
                <Stack spacing={2} sx={{ mt: 2 }}>
                    {compositionData.map((item) => (
                        <CompositionItem
                            key={item.label}
                            label={item.label}
                            percentage={item.percentage}
                            color={item.color}
                        />
                    ))}
                </Stack>
            </CardContent>
        </Card>
    )
}

export default HoldingsComposition
