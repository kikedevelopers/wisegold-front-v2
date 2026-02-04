import { Typography } from "@mui/material"
import InfoTable from "./InfoTable"
import { getAffiliationsWithAnswers } from "@component/CustomerAffiliantions/utils"
import type { ClientDataTransformed } from "@module/Customer/schemas/clientData.schema"

interface AffiliationsTableProps {
    clientData: ClientDataTransformed
}

const AffiliationsTable = ({ clientData }: AffiliationsTableProps) => {
    const affiliationsWithAnswers = getAffiliationsWithAnswers(clientData.affiliations)

    const rows = affiliationsWithAnswers.map((affiliation) => ({
        label: affiliation.question,
        value: (
            <Typography
                component="span"
                fontWeight={affiliation.value ? "bold" : "normal"}
                fontSize="0.8rem"
            >
                {affiliation.answer}
            </Typography>
        ),
    }))

    return <InfoTable title="Personal Affiliations" rows={rows} hideBorders />
}

export default AffiliationsTable
