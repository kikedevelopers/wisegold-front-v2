import { Box, Typography, Paper, Stack, Button, Slide } from "@mui/material"
import { ArrowLeft, Edit3 } from "lucide-react"
import { useAccountProfileLogic } from "./hooks/useAccountProfileLogic"
import { InfoCard, InfoRow, SectionTitle } from "./components/InfoComponents"

const AccountProfile = () => {
    const { accountData, handleClose, handleEditProfile } = useAccountProfileLogic()

    return (
        <Slide direction="down" in={true} mountOnEnter unmountOnExit timeout={400}>
            <Box sx={{ width: "100%", maxWidth: 1200, mx: "auto", p: 3 }}>
                <Paper
                    elevation={0}
                    sx={{
                        borderRadius: 3,
                        border: "1px solid",
                        borderColor: "divider",
                        overflow: "hidden",
                        backgroundColor: "background.paper",
                    }}
                >
                    <Box sx={{ p: 4 }}>
                        <Stack
                            direction="row"
                            justifyContent="space-between"
                            alignItems="center"
                            mb={4}
                        >
                            <Stack direction="row" alignItems="center" spacing={2}>
                                <Button
                                    startIcon={<ArrowLeft size={20} />}
                                    onClick={handleClose}
                                    sx={{
                                        textTransform: "none",
                                        color: "text.secondary",
                                        fontSize: "0.875rem",
                                        fontWeight: 500,
                                    }}
                                >
                                    Back
                                </Button>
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
                                    <InfoCard>
                                        <Stack direction="row" spacing={3}>
                                            <Box flex={1}>
                                                <InfoRow
                                                    label="Account Owner"
                                                    value={accountData.accountOwner}
                                                />
                                            </Box>
                                            <Box flex={1}>
                                                <InfoRow
                                                    label="Type of Account"
                                                    value={accountData.accountType}
                                                />
                                            </Box>
                                            <Box flex={1}>
                                                <InfoRow
                                                    label="Account Number"
                                                    value={accountData.accountNumber}
                                                />
                                            </Box>
                                        </Stack>
                                    </InfoCard>

                                    <InfoCard>
                                        <Stack spacing={1.5}>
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
                                        </Stack>
                                    </InfoCard>
                                </Stack>
                            </Box>

                            <Box flex={1}>
                                <SectionTitle>Personal Information</SectionTitle>
                                <InfoCard>
                                    <Stack spacing={1.5}>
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
                                    </Stack>
                                </InfoCard>
                            </Box>
                        </Stack>
                    </Box>
                </Paper>
            </Box>
        </Slide>
    )
}

export default AccountProfile
