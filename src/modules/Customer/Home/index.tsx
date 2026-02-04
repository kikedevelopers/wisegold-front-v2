import AccountTypeSelector from "../components/AccountTypeSelector"
import CustomerAcknowledgement from "../components/CustomerAcknowledgement"
import CustomerAccountApplication from "../components/CustomerAccountApplication"
import { useCustomerHome } from "./hooks/useCustomerHome"

const Home = () => {
    const {
        hasAccounts,
        currentStep,
        selectedAccountType,
        handleAccountTypeSelect,
        handleAcknowledgementSign,
        // handleAccountApplicationSign will be used when signature is implemented
    } = useCustomerHome()

    if (hasAccounts) {
        return (
            <>
                Dashboard (User has accounts)
            </>
        )
    }

    if (currentStep === "select_type") {
        return <AccountTypeSelector onSelect={handleAccountTypeSelect} />
    }

    if (currentStep === "acknowledgement" && selectedAccountType) {
        return (
            <CustomerAcknowledgement
                accountType={selectedAccountType}
                onSign={handleAcknowledgementSign}
            />
        )
    }

    if (currentStep === "account_application" && selectedAccountType) {
        return (
            <CustomerAccountApplication
                accountType={selectedAccountType}
            />
        )
    }

    if (currentStep === "additional_info") {
        return (
            <>
                Additional Info (Joint/Corporate accounts - Coming soon)
            </>
        )
    }

    if (currentStep === "completed") {
        return (
            <>
                Account creation completed!
            </>
        )
    }

    return null
}

export default Home