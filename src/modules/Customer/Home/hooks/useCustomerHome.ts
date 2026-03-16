import { useMemo } from "react"
import { useCustomerAcknowledgementStore } from "../../components/CustomerAcknowledgement/hooks/useCustomerAcknowledgement.store"
import { useAccountStatus } from "../../components/AccountTypeSelector/hooks/useAccountStatus"
import type { AccountTypeValue } from "@/utils/account_types"

export type CustomerHomeView = "loading" | "selector" | "pending_modal" | "dashboard" | "acknowledgement" | "account_application" | "additional_info" | "completed"

export const useCustomerHome = () => {
    const {
        selected_account_type,
        current_step,
        setSelectedAccountType,
        setCurrentStep,
    } = useCustomerAcknowledgementStore()

    const { accountStatus, isLoading } = useAccountStatus()

    const currentView = useMemo<CustomerHomeView>(() => {
        if (isLoading) return "loading"

        if (!accountStatus) return "selector"

        const hasActiveAccounts = accountStatus.hasActiveAccounts
        const hasPendingAccounts = accountStatus.hasPendingAccounts

        if (hasActiveAccounts) {
            return "dashboard"
        }

        if (hasPendingAccounts) {
            return "pending_modal"
        }

        if (current_step === "acknowledgement") return "acknowledgement"
        if (current_step === "account_application") return "account_application"
        if (current_step === "additional_info") return "additional_info"
        if (current_step === "completed") return "completed"

        return "selector"
    }, [isLoading, accountStatus, current_step])

    const handleAccountTypeSelect = (accountType: AccountTypeValue) => {
        setSelectedAccountType(accountType)
    }

    const handleAcknowledgementSuccess = () => {
        setCurrentStep("account_application")
    }

    const handleAccountApplicationSign = () => {
        const needsAdditionalInfo = selected_account_type === "joint" || selected_account_type === "corporate"

        if (needsAdditionalInfo) {
            setCurrentStep("additional_info")
        } else {
            setCurrentStep("completed")
        }
    }

    const handleContinuePendingProcess = () => {
        if (!accountStatus?.hasPendingAccounts || accountStatus.pendingAccounts.length === 0) {
            return
        }

        const pendingAccount = accountStatus.pendingAccounts[0]
        const stages = pendingAccount.stages

        setSelectedAccountType(pendingAccount.type as AccountTypeValue)

        if (stages.length === 0) {
            setCurrentStep("acknowledgement")
        } else if (stages.length === 1 && stages.includes(1)) {
            setCurrentStep("account_application")
        }
    }

    return {
        currentView,
        currentStep: current_step,
        selectedAccountType: selected_account_type,
        pendingAccounts: accountStatus?.pendingAccounts || [],
        handleAccountTypeSelect,
        handleAcknowledgementSuccess,
        handleAccountApplicationSign,
        handleContinuePendingProcess,
    }
}
