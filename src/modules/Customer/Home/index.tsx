import { CircularProgress, Container } from "@mui/material"
import AccountTypeSelector from "../components/AccountTypeSelector"
import CustomerAcknowledgement from "../components/CustomerAcknowledgement"
import CustomerAccountApplication from "../components/CustomerAccountApplication"
import CorporateInformationStep from "../components/CorporateInformationStep"
import PendingAccountModal from "../components/AccountTypeSelector/components/PendingAccountModal"
import { useCustomerHome } from "./hooks/useCustomerHome"

const Home = () => {
    const {
        currentView,
        selectedAccountType,
        pendingAccounts,
        hasPendingAccounts,
        showPendingModal,
        handleAccountTypeSelect,
        handleAcknowledgementSuccess,
        handleCorporateInfoContinue,
        handleContinuePendingProcess,
        handleClosePendingModal,
        // handleAccountApplicationSign will be used when signature is implemented
    } = useCustomerHome()

    const renderContent = () => {
        if (currentView === "loading") {
            return (
                <Container maxWidth="md" sx={{ py: 4, textAlign: "center" }}>
                    <CircularProgress />
                </Container>
            )
        }

        if (currentView === "dashboard") {
            return (
                <>
                    Dashboard (User has active accounts)
                </>
            )
        }

        if (currentView === "selector") {
            return <AccountTypeSelector onSelect={handleAccountTypeSelect} />
        }

        if (currentView === "corporate_info") {
            return <CorporateInformationStep onContinue={handleCorporateInfoContinue} />
        }

        if (currentView === "acknowledgement" && selectedAccountType) {
            return (
                <CustomerAcknowledgement
                    accountType={selectedAccountType}
                    onSuccess={handleAcknowledgementSuccess}
                />
            )
        }

        if (currentView === "account_application" && selectedAccountType) {
            return (
                <CustomerAccountApplication
                    accountType={selectedAccountType}
                />
            )
        }

        if (currentView === "additional_info") {
            return (
                <>
                    Additional Info (Joint/Corporate accounts - Coming soon)
                </>
            )
        }

        if (currentView === "completed") {
            return (
                <>
                    Account creation completed!
                </>
            )
        }

        return null
    }

    return (
        <>
            {renderContent()}
            <PendingAccountModal
                open={hasPendingAccounts && showPendingModal}
                pendingAccount={pendingAccounts[0] || null}
                onContinue={handleContinuePendingProcess}
                onClose={handleClosePendingModal}
                hasActiveAccounts={false}
            />
        </>
    )
}

export default Home