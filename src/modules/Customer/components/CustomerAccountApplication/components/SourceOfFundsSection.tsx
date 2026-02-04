import InfoTable from "./InfoTable"
import { getSourceOfFundsLabel } from "@component/FinancialInfo/components/SourceOfFunds/utils"
import type { ClientDataTransformed } from "@module/Customer/schemas/clientData.schema"

interface SourceOfFundsSectionProps {
    clientData: ClientDataTransformed
}

const SourceOfFundsSection = ({ clientData }: SourceOfFundsSectionProps) => {
    const { source_of_funds, other_source_of_funds } = clientData.investment_profile
    const sourceLabel = getSourceOfFundsLabel(source_of_funds)

    const rows = [
        { label: "Source of Funds", value: sourceLabel || "—" },
    ]

    if (other_source_of_funds) {
        rows.push({ label: "Other", value: other_source_of_funds })
    }

    return <InfoTable title="Sources of Funds" rows={rows} />
}

export default SourceOfFundsSection
