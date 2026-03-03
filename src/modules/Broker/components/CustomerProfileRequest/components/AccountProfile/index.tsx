import { Box, Stack, Slide } from "@mui/material"
import { useAccountProfileLogic } from "./hooks/useAccountProfileLogic"
import { ProfileHeader } from "./components/ProfileHeader"
import { UserInfoSection } from "./components/UserInfoSection"
import { PersonalInfoSection } from "./components/PersonalInfoSection"
import { AccountProfileSecondPart } from "./components/AccountProfileSecondPart"
import { SectionTitle } from "./components/InfoComponents"

const AccountProfile = () => {
    const {
        accountData,
        handleEditProfile,
        handleCustomerOnlineAccessChange,
        handleRetailDealerPrintoutChange,
        handleCompletedDocsChange,
        handleSubmittingElectronicallyChange,
        handleFeePurchaseChange,
        handleFeeSalesChange,
        handleInstructionsChange,
        handleViewDocuments,
        handleDownloadDocuments,
    } = useAccountProfileLogic()

    return (
        <Slide direction="up" in={true} mountOnEnter unmountOnExit timeout={400}>
            <Box sx={{ width: "100%", maxWidth: 1200, mx: "auto", p: 3 }}>
                <Box sx={{ p: 4 }}>
                    <ProfileHeader onEditProfile={handleEditProfile} />

                    <Stack direction="row" spacing={4}>
                        <Box flex={1}>
                            <SectionTitle>User Information</SectionTitle>
                            <UserInfoSection accountData={accountData} />
                        </Box>

                        <Box flex={1}>
                            <SectionTitle>Personal Information</SectionTitle>
                            <PersonalInfoSection accountData={accountData} />
                        </Box>
                    </Stack>

                    <AccountProfileSecondPart
                        monthEndStatements={accountData.monthEndStatements}
                        accountDocuments={accountData.accountDocuments}
                        feesCharges={accountData.feesCharges}
                        specialInstructions={accountData.specialInstructions}
                        onCustomerOnlineAccessChange={handleCustomerOnlineAccessChange}
                        onRetailDealerPrintoutChange={handleRetailDealerPrintoutChange}
                        onCompletedDocsChange={handleCompletedDocsChange}
                        onSubmittingElectronicallyChange={handleSubmittingElectronicallyChange}
                        onFeePurchaseChange={handleFeePurchaseChange}
                        onFeeSalesChange={handleFeeSalesChange}
                        onInstructionsChange={handleInstructionsChange}
                        onViewDocuments={handleViewDocuments}
                        onDownloadDocuments={handleDownloadDocuments}
                    />
                </Box>
            </Box>
        </Slide>
    )
}

export default AccountProfile
