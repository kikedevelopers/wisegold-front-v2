import { Box, Stack, Slide, Skeleton, Typography } from "@mui/material"
import { useAccountProfileLogic } from "./hooks/useAccountProfileLogic"
import { useAccountProfileEdit } from "./hooks/useAccountProfileEdit"
import { ProfileHeader } from "./components/ProfileHeader"
import { UserInfoSection } from "./components/UserInfoSection"
import { PersonalInfoSection } from "./components/PersonalInfoSection"
import { AccountProfileSecondPart } from "./components/AccountProfileSecondPart"
import { SignatureSection } from "./components/SignatureSection"
import { SectionTitle } from "./components/InfoComponents"

const AccountProfile = () => {
    const {
        apiData,
        accountData,
        isLoading,
        error,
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

    const { control, errors, isEditMode, handleSaveEdit, handleCancelEdit } =
        useAccountProfileEdit(apiData)

    return (
        <Slide direction="up" in={true} mountOnEnter unmountOnExit timeout={400}>
            <Box sx={{ width: "100%", maxWidth: 1200, mx: "auto", p: 3 }}>
                <Box sx={{ p: 4 }}>
                    {isLoading ? (
                        <Stack spacing={3}>
                            <Skeleton variant="rectangular" height={60} sx={{ borderRadius: 2 }} />
                            <Stack direction="row" spacing={4}>
                                <Skeleton variant="rectangular" height={300} sx={{ borderRadius: 2, flex: 1 }} />
                                <Skeleton variant="rectangular" height={300} sx={{ borderRadius: 2, flex: 1 }} />
                            </Stack>
                            <Skeleton variant="rectangular" height={200} sx={{ borderRadius: 2 }} />
                        </Stack>
                    ) : error ? (
                        <Box textAlign="center" py={8}>
                            <Typography color="error" variant="h6">
                                Error loading account details
                            </Typography>
                            <Typography color="text.secondary" variant="body2" mt={1}>
                                {error instanceof Error ? error.message : "Unknown error occurred"}
                            </Typography>
                        </Box>
                    ) : accountData ? (
                        <>
                            <ProfileHeader
                                isEditMode={isEditMode}
                                onEditProfile={handleEditProfile}
                                onSaveEdit={handleSaveEdit}
                                onCancelEdit={handleCancelEdit}
                            />

                            <Stack direction="row" spacing={4}>
                                <Box flex={1}>
                                    <SectionTitle>User Information</SectionTitle>
                                    <UserInfoSection
                                        accountData={accountData}
                                        isEditMode={isEditMode}
                                        control={control}
                                        errors={errors}
                                    />
                                </Box>

                                <Box flex={1}>
                                    <SectionTitle>Personal Information</SectionTitle>
                                    <PersonalInfoSection
                                        accountData={accountData}
                                        isEditMode={isEditMode}
                                        control={control}
                                        errors={errors}
                                    />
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

                            <SignatureSection />
                        </>
                    ) : null}
                </Box>
            </Box>
        </Slide>
    )
}

export default AccountProfile
