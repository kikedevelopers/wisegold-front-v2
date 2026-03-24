import { type FC } from "react"
import { PieChart } from "@mui/x-charts/PieChart"
import { Card, CardContent, Typography, Box, Stack } from "@mui/material"

interface CapitalRatioChartProps {
    outstandingFinancingBalance: number
    netEquityAtMarket: number
}

const CapitalRatioChart: FC<CapitalRatioChartProps> = ({
    outstandingFinancingBalance,
    netEquityAtMarket,
}) => {
    const total = outstandingFinancingBalance + netEquityAtMarket
    const outstandingPercentage = total > 0 ? Math.round((outstandingFinancingBalance / total) * 100) : 0
    const netEquityPercentage = total > 0 ? Math.round((netEquityAtMarket / total) * 100) : 0

    const data = [
        {
            id: 0,
            value: outstandingPercentage,
            label: `${outstandingPercentage}% Outstanding Financing Balance`,
            color: "#FF6B6B",
        },
        {
            id: 1,
            value: netEquityPercentage,
            label: `${netEquityPercentage}% Net Equity at Market`,
            color: "#3A7A8C",
        },
    ]

    return (
        <Card variant="outlined" sx={{ overflow: "hidden", borderRadius: 2, height: "100%" }}>
            <CardContent sx={{ padding: 3 }}>
                <Typography variant="h6" fontWeight={600} fontSize="1rem" gutterBottom>
                    Capital Ratio
                </Typography>
                <Stack direction="row" alignItems="center" justifyContent="center">
                    <Box sx={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        width: 220,
                        height: 220,
                        position: "relative"
                    }}>
                        <PieChart
                            series={[
                                {
                                    data,
                                    innerRadius: 45,
                                    outerRadius: 70,
                                    paddingAngle: 0,
                                    cornerRadius: 0,
                                    cx: 110,
                                    cy: 110,
                                    highlightScope: { fade: "global", highlight: "item" },
                                    faded: { innerRadius: 45, additionalRadius: -5, color: "gray" },
                                },
                            ]}
                            width={220}
                            height={220}
                            slotProps={{
                                legend: {
                                    hidden: true,
                                },
                            }}
                        />
                    </Box>
                    <Stack spacing={1.5} sx={{ flexShrink: 0 }}>
                        <Stack direction="row" spacing={1.5} alignItems="center">
                            <Box sx={{ width: 16, height: 16, borderRadius: 1, bgcolor: "#FF6B6B" }} />
                            <Typography variant="body2" fontSize="0.875rem" color="text.secondary">
                                {outstandingPercentage}% Outstanding Financing Balance
                            </Typography>
                        </Stack>
                        <Stack direction="row" spacing={1.5} alignItems="center">
                            <Box sx={{ width: 16, height: 16, borderRadius: 1, bgcolor: "#3A7A8C" }} />
                            <Typography variant="body2" fontSize="0.875rem" color="text.secondary">
                                {netEquityPercentage}% Net Equity at Market
                            </Typography>
                        </Stack>
                    </Stack>
                </Stack>
            </CardContent>
        </Card>
    )
}

export default CapitalRatioChart
