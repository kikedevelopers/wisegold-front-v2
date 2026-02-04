import { Box, Typography } from "@mui/material"
import ChipDisplay from "./ChipDisplay"
import { getInvestmentExperienceLabels } from "@component/FinancialInfo/components/InvestmentExperience/utils"
import type { ClientDataTransformed } from "@module/Customer/schemas/clientData.schema"

interface InvestmentExperienceSectionProps {
    clientData: ClientDataTransformed
}

const InvestmentExperienceSection = ({ clientData }: InvestmentExperienceSectionProps) => {
    const experienceLabels = getInvestmentExperienceLabels(clientData.investment_profile.experience)

    return (
        <Box>
            <Typography variant="subtitle2" fontWeight="bold" mb={1}>
                Investment Experience
            </Typography>
            <ChipDisplay values={experienceLabels} />
        </Box>
    )
}

export default InvestmentExperienceSection
