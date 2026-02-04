import InfoTable from "./InfoTable"
import ChipDisplay from "./ChipDisplay"
import { getAnnualIncomeLabel } from "@component/FinancialInfo/components/EstimatedAnnualIncome/utils"
import { getNetWorthLabel } from "@component/FinancialInfo/components/EstimatedNetWorth/utils"
import { getLiquidNetWorthLabel } from "@component/FinancialInfo/components/EstimatedLiquidNetWorth/utils"
import type { ClientDataTransformed } from "@module/Customer/schemas/clientData.schema"

interface FinancialInfoTableProps {
    clientData: ClientDataTransformed
}

const FinancialInfoTable = ({ clientData }: FinancialInfoTableProps) => {
    const { financial_info } = clientData

    const rows = [
        { label: "Approximate annual income", value: <ChipDisplay values={[getAnnualIncomeLabel(financial_info.annual_income)]} /> },
        { label: "Approximate net worth", value: <ChipDisplay values={[getNetWorthLabel(financial_info.net_worth)]} /> },
        { label: "Approximate liquid net worth", value: <ChipDisplay values={[getLiquidNetWorthLabel(financial_info.liquid_net_worth)]} /> },
    ]

    return <InfoTable title="Financial Information (USD $)" rows={rows} />
}

export default FinancialInfoTable
