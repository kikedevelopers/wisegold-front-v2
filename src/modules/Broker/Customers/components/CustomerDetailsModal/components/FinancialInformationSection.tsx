import { Box, Chip, Stack, styled, Typography } from "@mui/material"

interface FinancialInformationSectionProps {
    financialInformation1: string
    financialInformation2: string
    financialInformation3: string
    investmentExperience: string
    sourcesFunds: string
    sourcesFundsOther: string
}

const SectionTitle = styled(Typography)(({ theme }) => ({
    fontSize: "0.85rem",
    fontWeight: 600,
    color: theme.palette.text.primary,
    marginBottom: theme.spacing(1.5),
}))

const FinancialRow = styled(Box)(({ theme }) => ({
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing(1.5),
    "&:last-child": {
        marginBottom: 0,
    },
}))

const FinancialLabel = styled(Typography)(({ theme }) => ({
    fontSize: "0.8rem",
    color: theme.palette.text.secondary,
    fontWeight: 400,
}))

const FinancialValue = styled(Box)(({ theme }) => ({
    fontSize: "0.75rem",
    fontWeight: 500,
    color: theme.palette.text.primary,
    border: `1px solid ${theme.palette.divider}`,
    borderRadius: theme.spacing(3),
    padding: theme.spacing(0.5, 1.5),
    backgroundColor: "#f8f6fc",
}))

const ExperienceChip = styled(Chip)(({ theme }) => ({
    fontSize: "0.7rem",
    height: "auto",
    padding: theme.spacing(0.5, 0),
    backgroundColor: "#f8f6fc",
    border: `1px solid ${theme.palette.divider}`,
    borderRadius: theme.spacing(3),
    "& .MuiChip-label": {
        paddingLeft: theme.spacing(1),
        paddingRight: theme.spacing(1),
    },
}))

const SubSectionTitle = styled(Typography)(({ theme }) => ({
    fontSize: "0.8rem",
    fontWeight: 500,
    color: theme.palette.text.primary,
    marginBottom: theme.spacing(1),
    marginTop: theme.spacing(2),
}))

const SourcesValue = styled(Typography)(({ theme }) => ({
    fontSize: "0.8rem",
    color: theme.palette.text.secondary,
    fontWeight: 400,
}))

export const FinancialInformationSection = ({
    financialInformation1,
    financialInformation2,
    financialInformation3,
    investmentExperience,
    sourcesFunds,
    sourcesFundsOther,
}: FinancialInformationSectionProps) => {
    const experienceItems = investmentExperience !== "-"
        ? investmentExperience.split(",").map(item => item.trim())
        : []

    return (
        <Box>
            <SectionTitle>Financial Information (USD $)</SectionTitle>

            <FinancialRow>
                <FinancialLabel>Approximate annual income</FinancialLabel>
                <FinancialValue>{financialInformation1}</FinancialValue>
            </FinancialRow>

            <FinancialRow>
                <FinancialLabel>Approximate net worth</FinancialLabel>
                <FinancialValue>{financialInformation2}</FinancialValue>
            </FinancialRow>

            <FinancialRow>
                <FinancialLabel>Approximate liquid net worth</FinancialLabel>
                <FinancialValue>{financialInformation3}</FinancialValue>
            </FinancialRow>

            <SubSectionTitle>Investment Experience</SubSectionTitle>
            <Stack direction="row" flexWrap="wrap" gap={1}>
                {experienceItems.length > 0 ? (
                    experienceItems.map((item, index) => (
                        <ExperienceChip key={index} label={item} size="small" />
                    ))
                ) : (
                    <SourcesValue>-</SourcesValue>
                )}
            </Stack>

            <SubSectionTitle>Sources of Funds</SubSectionTitle>
            <SourcesValue>{sourcesFunds}</SourcesValue>
            {sourcesFundsOther && sourcesFundsOther !== "-" && (
                <SourcesValue sx={{ mt: 0.5 }}>{sourcesFundsOther}</SourcesValue>
            )}
        </Box>
    )
}
