import { Box, styled, Typography } from "@mui/material"

interface EmploymentInformationSectionProps {
    employmentStatus: string
    employmentBusinessName: string
    employmentBusinessType: string
    employmentCountry: string
    employmentState: string
    employmentCity: string
    employmentAddress1: string
    employmentAddress2: string
    employmentZipcode: string
}

const SectionTitle = styled(Typography)(({ theme }) => ({
    fontSize: "0.85rem",
    fontWeight: 600,
    color: theme.palette.text.primary,
    marginBottom: theme.spacing(1.5),
}))

const InfoSection = styled(Box)(({ theme }) => ({
    border: `1px solid ${theme.palette.divider}`,
    borderRadius: theme.spacing(1.5),
    overflow: "hidden",
}))

const InfoRow = styled(Box)(({ theme }) => ({
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: theme.spacing(1.5, 2.5),
    borderBottom: `1px solid ${theme.palette.divider}`,
    "&:last-child": {
        borderBottom: "none",
    },
}))

const InfoLabel = styled(Typography)(({ theme }) => ({
    fontSize: "0.8rem",
    color: theme.palette.text.secondary,
    fontWeight: 400,
}))

const InfoValue = styled(Typography)(({ theme }) => ({
    fontSize: "0.8rem",
    fontWeight: 500,
    color: theme.palette.text.primary,
}))

export const EmploymentInformationSection = ({
    employmentStatus,
    employmentBusinessName,
    employmentBusinessType,
    employmentCountry,
    employmentState,
    employmentCity,
    employmentAddress1,
    employmentAddress2,
    employmentZipcode,
}: EmploymentInformationSectionProps) => {
    return (
        <Box>
            <SectionTitle>Employment Information</SectionTitle>

            <InfoSection>
                <InfoRow>
                    <InfoLabel>Employment Status</InfoLabel>
                    <InfoValue>{employmentStatus}</InfoValue>
                </InfoRow>
                <InfoRow>
                    <InfoLabel>Business Name</InfoLabel>
                    <InfoValue>{employmentBusinessName}</InfoValue>
                </InfoRow>
                <InfoRow>
                    <InfoLabel>Business Type</InfoLabel>
                    <InfoValue>{employmentBusinessType}</InfoValue>
                </InfoRow>
                <InfoRow>
                    <InfoLabel>Country</InfoLabel>
                    <InfoValue>{employmentCountry}</InfoValue>
                </InfoRow>
                <InfoRow>
                    <InfoLabel>State / Province / Department</InfoLabel>
                    <InfoValue>{employmentState}</InfoValue>
                </InfoRow>
                <InfoRow>
                    <InfoLabel>City / Municipality</InfoLabel>
                    <InfoValue>{employmentCity}</InfoValue>
                </InfoRow>
                <InfoRow>
                    <InfoLabel>Street Address</InfoLabel>
                    <InfoValue>{employmentAddress1}</InfoValue>
                </InfoRow>
                <InfoRow>
                    <InfoLabel>Apartment , Suite , Unit , etc.</InfoLabel>
                    <InfoValue>{employmentAddress2}</InfoValue>
                </InfoRow>
                <InfoRow>
                    <InfoLabel>Zip Code / Postal Code</InfoLabel>
                    <InfoValue>{employmentZipcode}</InfoValue>
                </InfoRow>
            </InfoSection>
        </Box>
    )
}
