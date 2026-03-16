import { CircularProgress, Container } from "@mui/material"
import AccountTypeSelector from "../components/AccountTypeSelector"
import CustomerAcknowledgement from "../components/CustomerAcknowledgement"
import CustomerAccountApplication from "../components/CustomerAccountApplication"
import PendingAccountBlockingModal from "./components/PendingAccountBlockingModal"
import { useCustomerHome } from "./hooks/useCustomerHome"

const Home = () => {
    const {
        currentView,
        selectedAccountType,
        pendingAccounts,
        handleAccountTypeSelect,
        handleAcknowledgementSuccess,
        handleContinuePendingProcess,
        // handleAccountApplicationSign will be used when signature is implemented
    } = useCustomerHome()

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

    if (currentView === "pending_modal") {
        return (
            <PendingAccountBlockingModal
                pendingAccount={pendingAccounts[0]}
                onContinue={handleContinuePendingProcess}
            />
        )
    }

    if (currentView === "selector") {
        return <AccountTypeSelector onSelect={handleAccountTypeSelect} />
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

export default Home