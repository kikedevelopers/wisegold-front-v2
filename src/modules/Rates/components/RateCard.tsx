import { type FC } from "react"
import { Card, CardContent, Typography } from "@mui/material"

export interface RateItem {
    calculate: boolean
    name: string
    value: number
}

interface RateCardProps {
    rate: RateItem
}

export const RateCard: FC<RateCardProps> = ({ rate }) => (
    <Card
        variant="outlined"
        sx={{
            borderRadius: 2,
            borderColor: "grey.300",
            transition: "all 0.2s ease-in-out",
            cursor: "pointer",
            backgroundColor: "background.paper",
            width: 198,
            height: 120,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            "&:hover": {
                transform: "translateY(-2px)",
                boxShadow: (theme) => theme.shadows[3],
            },
        }}
    >
        <CardContent
            sx={{
                padding: "16px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                gap: 0.5,
                width: "100%",
            }}
        >
            <Typography
                variant="caption"
                color="text.secondary"
                fontSize="0.65rem"
                fontWeight={400}
                sx={{
                    textTransform: "uppercase",
                    letterSpacing: "0.025em",
                    lineHeight: 1.2,
                }}
            >
                {rate.name}
            </Typography>
            <Typography
                variant="h5"
                fontWeight={600}
                fontSize="1.5rem"
                color="text.primary"
                sx={{ lineHeight: 1.3 }}
            >
                {rate.value.toFixed(2).replace(".", ",")}%
            </Typography>
        </CardContent>
    </Card>
)
