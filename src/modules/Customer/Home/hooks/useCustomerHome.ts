import { useGetAuthenticatedUser } from "@/hooks/useGetAuthenticatedUser"
import { isCustomerUser } from "@/utils/typeGuards"
import { useCustomerAcknowledgementStore } from "../../components/CustomerAcknowledgement/hooks/useCustomerAcknowledgement.store"
import type { AcknowledgementSignatureSchemaType } from "../../components/CustomerAcknowledgement/schemas/acknowledgement.schema"
import type { AccountTypeValue } from "@/utils/account_types"

export const useCustomerHome = () => {
    const { data: user } = useGetAuthenticatedUser()

    const {
        selected_account_type,
        current_step,
        setSelectedAccountType,
        setCurrentStep,
        setAcknowledgementSignature,
    } = useCustomerAcknowledgementStore()

    const hasAccounts = isCustomerUser(user) && user.accounts && user.accounts.length > 0

    const handleAccountTypeSelect = (accountType: AccountTypeValue) => {
        setSelectedAccountType(accountType)
    }

    const handleAcknowledgementSign = (data: AcknowledgementSignatureSchemaType) => {
        setAcknowledgementSignature({
            signature: data.signature,
            ip_address: data.ip_address,
            timestamp: new Date().toISOString(),
        })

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

    return {
        hasAccounts,
        currentStep: current_step,
        selectedAccountType: selected_account_type,
        handleAccountTypeSelect,
        handleAcknowledgementSign,
        handleAccountApplicationSign,
    }
}
