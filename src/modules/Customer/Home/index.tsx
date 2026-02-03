import AccountTypeSelector from "../components/AccountTypeSelector"
import CustomerAcknowledgement from "../components/CustomerAcknowledgement"
import { useCustomerHome } from "./hooks/useCustomerHome"

const Home = () => {
    const {
        hasAccounts,
        currentStep,
        selectedAccountType,
        handleAccountTypeSelect,
        handleAcknowledgementSign,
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