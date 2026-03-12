import { useState } from "react"
import type { AccountTypeValue } from "@/utils/account_types"

interface UseAccountTypeSelectorReturn {
    showJointModal: boolean
    handleAccountTypeClick: (accountType: AccountTypeValue) => void
    handleJointModalConfirm: () => void
    handleJointModalClose: () => void
}

export const useAccountTypeSelector = (
    onSelect: (accountType: AccountTypeValue) => void
): UseAccountTypeSelectorReturn => {
    const [showJointModal, setShowJointModal] = useState(false)

    const handleAccountTypeClick = (accountType: AccountTypeValue) => {
        if (accountType === "joint") {
            setShowJointModal(true)
        } else {
            onSelect(accountType)
        }
    }

    const handleJointModalConfirm = () => {
        setShowJointModal(false)
        onSelect("joint")
    }

    const handleJointModalClose = () => {
        setShowJointModal(false)
    }

    return {
        showJointModal,
        handleAccountTypeClick,
        handleJointModalConfirm,
        handleJointModalClose,
    }
}
