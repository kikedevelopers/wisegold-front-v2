import { type FC } from "react"
import HoldingsReport from "@/components/HoldingsReport"
import { useHoldingsReport } from "@/components/HoldingsReport/hooks/useHoldingsReport"

const Portfolio: FC = () => {
    const { holdings, prices, isLoading } = useHoldingsReport()

    return (
        <HoldingsReport
            holdings={holdings}
            prices={prices}
            isLoading={isLoading}
            title="Holdings Report"
            description="Detailed report showing the composition of your metal and cash holdings, with updated valuation and balance sheet."
        />
    )
}

export default Portfolio
