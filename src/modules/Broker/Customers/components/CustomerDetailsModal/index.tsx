import { Box, DialogContent, IconButton, Stack, styled, Typography, Skeleton } from "@mui/material"
import { X } from "lucide-react"
import { StyledDialog, StyledDialogTitle } from "./DialogWrapper"
import { useBrokerClientDetails } from "./hooks/useBrokerClientDetails"
import { FinancialInformationSection, EmploymentInformationSection } from "./components"

interface CustomerDetailsModalProps {
    open: boolean
    onClose: () => void
    clientId: string | null
}

const HeaderCard = styled(Box)(({ theme }) => ({
    display: "flex",
    backgroundColor: "#f8f6fc",
    borderRadius: theme.spacing(1.5),
    border: `1px solid ${theme.palette.divider}`,
    padding: theme.spacing(2, 2.5),
    marginBottom: theme.spacing(1.5),
}))

const HeaderColumn = styled(Box)({
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: "2px",
})

const HeaderLabel = styled(Typography)(({ theme }) => ({
    fontSize: "0.7rem",
    color: theme.palette.text.secondary,
    textTransform: "none",
    fontWeight: 400,
    letterSpacing: "0.2px",
}))

const HeaderValue = styled(Typography)(({ theme }) => ({
    fontSize: "0.875rem",
    fontWeight: 600,
    color: theme.palette.text.primary,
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

const SectionTitle = styled(Typography)(({ theme }) => ({
    fontSize: "0.85rem",
    fontWeight: 600,
    color: theme.palette.text.primary,
    marginBottom: theme.spacing(1.5),
}))

export const CustomerDetailsModal = ({ open, onClose, clientId }: CustomerDetailsModalProps) => {
    const { data: clientData, isLoading, error } = useBrokerClientDetails(clientId)

    return (
        <StyledDialog open={open} onClose={onClose} maxWidth="lg" fullWidth>
            <StyledDialogTitle sx={{ justifyContent: "flex-end" }}>
                <IconButton onClick={onClose} aria-label="close" size="small">
                    <X size={20} />
                </IconButton>
            </StyledDialogTitle>
            <DialogContent sx={{ padding: "20px 24px 28px" }}>
                {isLoading ? (
                    <Stack spacing={2}>
                        <Skeleton variant="rectangular" height={60} sx={{ borderRadius: 2 }} />
                        <Stack direction="row" spacing={3}>
                            <Skeleton variant="rectangular" height={300} sx={{ borderRadius: 2, flex: 1 }} />
                            <Skeleton variant="rectangular" height={300} sx={{ borderRadius: 2, flex: 1 }} />
                        </Stack>
                    </Stack>
                ) : error ? (
                    <Box textAlign="center" py={4}>
                        <Typography color="error">Error loading client details</Typography>
                    </Box>
                ) : clientData ? (
                    <Stack spacing={3}>
                        {/* First Row - User and Personal Information */}
                        <Stack direction="row" spacing={3}>
                            {/* User Information Column */}
                            <Box flex={1}>
                                <SectionTitle>User Information</SectionTitle>

                                {/* Header Card with Account Info */}
                                <HeaderCard>
                                    <HeaderColumn>
                                        <HeaderLabel>Account Owner</HeaderLabel>
                                        <HeaderValue>{clientData.fullName}</HeaderValue>
                                    </HeaderColumn>
                                    <HeaderColumn>
                                        <HeaderLabel>Type of Account</HeaderLabel>
                                        <HeaderValue>Individual Account</HeaderValue>
                                    </HeaderColumn>
                                    <HeaderColumn>
                                        <HeaderLabel>Account Number</HeaderLabel>
                                        <HeaderValue>-</HeaderValue>
                                    </HeaderColumn>
                                </HeaderCard>

                                {/* Info Section */}
                                <InfoSection>
                                    <InfoRow>
                                        <InfoLabel>Date of Birth</InfoLabel>
                                        <InfoValue>{clientData.dateOfBirth}</InfoValue>
                                    </InfoRow>
                                    <InfoRow>
                                        <InfoLabel>SIN/SSN/ITIN/TAX/ID/CC</InfoLabel>
                                        <InfoValue>{clientData.sin}</InfoValue>
                                    </InfoRow>
                                    <InfoRow>
                                        <InfoLabel>Secondary ID Type</InfoLabel>
                                        <InfoValue>{clientData.secondaryIdType}</InfoValue>
                                    </InfoRow>
                                    <InfoRow>
                                        <InfoLabel>Secondary ID Number</InfoLabel>
                                        <InfoValue>{clientData.secondaryIdNumber}</InfoValue>
                                    </InfoRow>
                                    <InfoRow>
                                        <InfoLabel>Secondary ID Expiration</InfoLabel>
                                        <InfoValue>{clientData.secondaryIdExpiration}</InfoValue>
                                    </InfoRow>
                                </InfoSection>
                            </Box>

                            {/* Personal Information Column */}
                            <Box flex={1}>
                                <SectionTitle>Personal Information</SectionTitle>

                                <InfoSection>
                                    <InfoRow>
                                        <InfoLabel>Email</InfoLabel>
                                        <InfoValue>{clientData.email}</InfoValue>
                                    </InfoRow>
                                    <InfoRow>
                                        <InfoLabel>Mobile Phone</InfoLabel>
                                        <InfoValue>{clientData.mobilePhone}</InfoValue>
                                    </InfoRow>
                                    <InfoRow>
                                        <InfoLabel>Work Phone</InfoLabel>
                                        <InfoValue>{clientData.workPhone}</InfoValue>
                                    </InfoRow>
                                    <InfoRow>
                                        <InfoLabel>Home Phone</InfoLabel>
                                        <InfoValue>{clientData.homePhone}</InfoValue>
                                    </InfoRow>
                                    <InfoRow>
                                        <InfoLabel>Country of Citizenship</InfoLabel>
                                        <InfoValue>{clientData.countryOfCitizenship}</InfoValue>
                                    </InfoRow>
                                    <InfoRow>
                                        <InfoLabel>Country of Residency</InfoLabel>
                                        <InfoValue>{clientData.countryOfResidency}</InfoValue>
                                    </InfoRow>
                                    <InfoRow>
                                        <InfoLabel>State / Province</InfoLabel>
                                        <InfoValue>{clientData.state}</InfoValue>
                                    </InfoRow>
                                    <InfoRow>
                                        <InfoLabel>City</InfoLabel>
                                        <InfoValue>{clientData.city}</InfoValue>
                                    </InfoRow>
                                    <InfoRow>
                                        <InfoLabel>Physical Address</InfoLabel>
                                        <InfoValue>{clientData.physicalAddress}</InfoValue>
                                    </InfoRow>
                                    <InfoRow>
                                        <InfoLabel>Zip Code</InfoLabel>
                                        <InfoValue>{clientData.zipCode}</InfoValue>
                                    </InfoRow>
                                </InfoSection>
                            </Box>
                        </Stack>

                        {/* Second Row - Financial and Employment Information */}
                        <Stack direction="row" spacing={3}>
                            <Box flex={1}>
                                <FinancialInformationSection
                                    financialInformation1={clientData.financialInformation1}
                                    financialInformation2={clientData.financialInformation2}
                                    financialInformation3={clientData.financialInformation3}
                                    investmentExperience={clientData.investmentExperience}
                                    sourcesFunds={clientData.sourcesFunds}
                                    sourcesFundsOther={clientData.sourcesFundsOther}
                                />
                            </Box>
                            <Box flex={1}>
                                <EmploymentInformationSection
                                    employmentStatus={clientData.employmentStatus}
                                    employmentBusinessName={clientData.employmentBusinessName}
                                    employmentBusinessType={clientData.employmentBusinessType}
                                    employmentCountry={clientData.employmentCountry}
                                    employmentState={clientData.employmentState}
                                    employmentCity={clientData.employmentCity}
                                    employmentAddress1={clientData.employmentAddress1}
                                    employmentAddress2={clientData.employmentAddress2}
                                    employmentZipcode={clientData.employmentZipcode}
                                />
                            </Box>
                        </Stack>
                    </Stack>
                ) : null}
            </DialogContent>
        </StyledDialog>
    )
}

export default CustomerDetailsModal
