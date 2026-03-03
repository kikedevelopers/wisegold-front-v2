import { Box, Typography, Stack, Button, Slide } from "@mui/material"
import { Edit3 } from "lucide-react"
import { useAccountProfileLogic } from "./hooks/useAccountProfileLogic"
import { InfoCard, InfoRow, SectionTitle, HeaderCard, HeaderField } from "./components/InfoComponents"

const AccountProfile = () => {
    const { accountData, handleEditProfile } = useAccountProfileLogic()

    return (
        <Slide direction="up" in={true} mountOnEnter unmountOnExit timeout={400}>
            <Box sx={{ width: "100%", maxWidth: 1200, mx: "auto", p: 3 }}>
                <Box sx={{ p: 4 }}>
                    <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                        mb={4}
                    >
                        <Stack direction="row" alignItems="center" spacing={2}>

                            <Typography variant="h5" fontWeight={600}>
                                Customer Account Profile
                            </Typography>
                        </Stack>
                        <Button
                            endIcon={<Edit3 size={16} />}
                            onClick={handleEditProfile}
                            sx={{
                                textTransform: "none",
                                color: "text.secondary",
                                fontSize: "0.875rem",
                                fontWeight: 500,
                            }}
                        >
                            Edit profile
                        </Button>
                    </Stack>

                    <Stack direction="row" spacing={4}>
                        <Box flex={1}>
                            <SectionTitle>User Information</SectionTitle>
                            <Stack spacing={2}>
                                <HeaderCard>
                                    <Stack direction="row">
                                        <HeaderField
                                            label="Account Owner"
                                            value={accountData.accountOwner}
                                        />
                                        <HeaderField
                                            label="Type of Account"
                                            value={accountData.accountType}
                                        />
                                        <HeaderField
                                            label="Account Number"
                                            value={accountData.accountNumber}
                                        />
                                    </Stack>
                                </HeaderCard>

                                <InfoCard>
                                    <InfoRow
                                        label="Date of Birth"
                                        value={accountData.dateOfBirth}
                                    />
                                    <InfoRow
                                        label="SIN/SSN/ITIN/TAXID/CC"
                                        value={accountData.sin}
                                    />
                                    <InfoRow
                                        label="Secondary ID Type"
                                        value={accountData.secondaryIdType}
                                    />
                                    <InfoRow
                                        label="Secondary ID Number"
                                        value={accountData.secondaryIdNumber}
                                    />
                                    <InfoRow
                                        label="Secondary ID Expiration"
                                        value={accountData.secondaryIdExpiration}
                                    />
                                </InfoCard>
                            </Stack>
                        </Box>

                        <Box flex={1}>
                            <SectionTitle>Personal Information</SectionTitle>
                            <InfoCard>
                                <InfoRow label="Email" value={accountData.email} />
                                <InfoRow
                                    label="Mobile Phone"
                                    value={accountData.mobilePhone}
                                />
                                <InfoRow label="Work Phone" value={accountData.workPhone} />
                                <InfoRow label="Home Phone" value={accountData.homePhone} />
                                <InfoRow
                                    label="Country of Citizenship"
                                    value={accountData.countryOfCitizenship}
                                />
                                <InfoRow
                                    label="Country of Residency"
                                    value={accountData.countryOfResidency}
                                />
                                <InfoRow label="State / Province" value={accountData.state} />
                                <InfoRow label="City" value={accountData.city} />
                                <InfoRow
                                    label="Physical Address"
                                    value={accountData.physicalAddress}
                                />
                                <InfoRow label="Zip Code" value={accountData.zipCode} />
                            </InfoCard>
                        </Box>
                    </Stack>
                </Box>
            </Box>
        </Slide>
    )
}

export default AccountProfile
