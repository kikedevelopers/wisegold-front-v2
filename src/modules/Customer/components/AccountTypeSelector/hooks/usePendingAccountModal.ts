import { useState, useMemo } from "react"
import type { TransformedAccountItem } from "@/api/services/account/schemas/accountStatusSchema"

interface UsePendingAccountModalProps {
    pendingAccounts: TransformedAccountItem[]
    hasPendingAccounts: boolean
}

export const usePendingAccountModal = ({ pendingAccounts, hasPendingAccounts }: UsePendingAccountModalProps) => {
    const [isDismissed, setIsDismissed] = useState(false)

    const pendingAccount = useMemo(() => {
        if (hasPendingAccounts && pendingAccounts.length > 0) {
            return pendingAccounts[0]
        }
        return null
    }, [hasPendingAccounts, pendingAccounts])

    const showPendingModal = useMemo(() => {
        return hasPendingAccounts && pendingAccount !== null && !isDismissed
    }, [hasPendingAccounts, pendingAccount, isDismissed])

    const handleContinueProcess = () => {
        if (!pendingAccount) return

        const stages = pendingAccount.stages

        if (stages.length === 2 && stages.includes(1) && stages.includes(2)) {
            setIsDismissed(true)
            return
        }

        setIsDismissed(true)
    }

    const handleClosePendingModal = () => {
        setIsDismissed(true)
    }

    return {
        showPendingModal,
        pendingAccount,
        handleContinueProcess,
        handleClosePendingModal,
    }
}
