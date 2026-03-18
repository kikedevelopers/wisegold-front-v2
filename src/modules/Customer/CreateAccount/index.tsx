import { useCustomerAcknowledgementStore } from "../components/CustomerAcknowledgement/hooks/useCustomerAcknowledgement.store"
import AccountTypeSelector from "../components/AccountTypeSelector"
import CustomerAcknowledgement from "../components/CustomerAcknowledgement"
import CustomerAccountApplication from "../components/CustomerAccountApplication"
import CorporateInformationStep from "../components/CorporateInformationStep"
import PendingAccountModal from "../components/AccountTypeSelector/components/PendingAccountModal"
import { useAccountStatus } from "../components/AccountTypeSelector/hooks/useAccountStatus"
import { useState, useMemo } from "react"
import { CircularProgress, Container } from "@mui/material"
import { useNavigate } from "react-router"
import type { AccountTypeValue } from "@/utils/account_types"

const CreateAccount = () => {
    const {
        selected_account_type,
        current_step,
        setSelectedAccountType,
        setCurrentStep,
    } = useCustomerAcknowledgementStore()

    const { accountStatus, isLoading } = useAccountStatus()
    const [showPendingModal, setShowPendingModal] = useState(true)

    const hasPendingAccounts = accountStatus?.hasPendingAccounts || false
    const pendingAccounts = accountStatus?.pendingAccounts || []

    const navigate = useNavigate()

    const handleAccountTypeSelect = (accountType: AccountTypeValue) => {
        setSelectedAccountType(accountType)
    }

    const handleCorporateInfoContinue = () => {
        setCurrentStep("acknowledgement")
    }

    const handleAcknowledgementComplete = (accountId: string) => {
        navigate(`/create-account?accountId=${accountId}`, { replace: true })
        setCurrentStep("account_application")
    }

    const handleContinuePendingProcess = () => {
        setShowPendingModal(false)

        if (!pendingAccounts[0]) return

        const accountId = pendingAccounts[0].id
        const stages = pendingAccounts[0].stages

        if (stages.length === 0) {
            setSelectedAccountType(pendingAccounts[0].type as AccountTypeValue)
            setCurrentStep("acknowledgement")
        } else if (stages.length === 1 && stages.includes(1)) {
            navigate(`/create-account?accountId=${accountId}`, { replace: true })
            setSelectedAccountType(pendingAccounts[0].type as AccountTypeValue)
            setCurrentStep("account_application")
        }
    }

    const handleClosePendingModal = () => {
        setShowPendingModal(false)
    }

    const currentView = useMemo(() => {
        if (current_step === "corporate_info") return "corporate_info"
        if (current_step === "acknowledgement") return "acknowledgement"
        if (current_step === "account_application") return "account_application"
        if (current_step === "additional_info") return "additional_info"
        if (current_step === "completed") return "completed"
        return "selector"
    }, [current_step])

    if (isLoading) {
        return (
            <Container maxWidth="md" sx={{ py: 4, textAlign: "center" }}>
                <CircularProgress />
            </Container>
        )
    }

    return (
        <>
            {currentView === "selector" && (
                <AccountTypeSelector onSelect={handleAccountTypeSelect} />
            )}

            {currentView === "corporate_info" && (
                <CorporateInformationStep onContinue={handleCorporateInfoContinue} />
            )}

            {currentView === "acknowledgement" && selected_account_type && (
                <CustomerAcknowledgement
                    accountType={selected_account_type}
                    onSuccess={handleAcknowledgementComplete}
                />
            )}

            {currentView === "account_application" && selected_account_type && (
                <CustomerAccountApplication
                    accountType={selected_account_type}
                />
            )}

            {currentView === "additional_info" && (
                <>
                    Additional Info (Joint/Corporate accounts - Coming soon)
                </>
            )}

            {currentView === "completed" && (
                <>
                    Account creation completed!
                </>
            )}

            <PendingAccountModal
                open={hasPendingAccounts && showPendingModal}
                pendingAccount={pendingAccounts[0] || null}
                onContinue={handleContinuePendingProcess}
                onClose={handleClosePendingModal}
                hasActiveAccounts={accountStatus?.hasActiveAccounts || false}
            />
        </>
    )
}

export default CreateAccount
