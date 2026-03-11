import { useCallback } from "react"
import { useApertureFileMutation } from "../../../hooks/useAccountStatus"
import { useDownloadBase64File } from "@/hooks/useDownloadBase64File"
import type { AccountStatusTransformed } from "@/api/services/admin/schemas/accountStatusByIdSchema"

interface UseDownloadActionsProps {
    accountId: string | null
    accountData: AccountStatusTransformed | undefined
}

export const useDownloadActions = ({ accountId, accountData }: UseDownloadActionsProps) => {
    const apertureFileMutation = useApertureFileMutation()
    const { downloadFile } = useDownloadBase64File()

    const handleDownloadAcknowledgment = useCallback(async () => {
        if (!accountData?.documents.acknowledgment || !accountId) return

        try {
            const base64 = await apertureFileMutation.mutateAsync({
                account_id: accountId,
                url: `accounts/${accountId}/aperture/${accountData.documents.acknowledgment.fileName}.${accountData.documents.acknowledgment.extension}`,
            })

            downloadFile(base64, {
                mimeType: "application/pdf",
                fileName: `Acknowledgment_${accountData.accountNumber}.pdf`,
            })
        } catch (error) {
            console.error("Error downloading acknowledgment:", error)
        }
    }, [accountData, accountId, apertureFileMutation, downloadFile])

    const handleDownloadCustomerApplication = useCallback(async () => {
        if (!accountData?.documents.customerApplication || !accountId) return

        try {
            const base64 = await apertureFileMutation.mutateAsync({
                account_id: accountId,
                url: `accounts/${accountId}/aperture/${accountData.documents.customerApplication.fileName}.${accountData.documents.customerApplication.extension}`,
            })

            downloadFile(base64, {
                mimeType: "application/pdf",
                fileName: `CustomerAccountApplication_${accountData.accountNumber}.pdf`,
            })
        } catch (error) {
            console.error("Error downloading customer application:", error)
        }
    }, [accountData, accountId, apertureFileMutation, downloadFile])

    const handleDownloadCustomerProfile = useCallback(async () => {
        // Placeholder for customer profile download
        console.log("Customer Account Profile download not implemented yet")
    }, [])

    const handleDownloadIDs = useCallback(async () => {
        // Placeholder for IDs download
        console.log("Download IDs not implemented yet")
    }, [])

    const handleReview = useCallback(async () => {
        // Placeholder for review action
        console.log("Review action not implemented yet")
    }, [])

    const isPending = apertureFileMutation.isPending

    const getIsDisabled = useCallback(
        (type: "acknowledgment" | "customerApplication") => {
            if (type === "acknowledgment") {
                return !accountData?.documents.acknowledgment || isPending
            }
            if (type === "customerApplication") {
                return !accountData?.documents.customerApplication || isPending
            }
            return false
        },
        [accountData, isPending]
    )

    return {
        handleDownloadAcknowledgment,
        handleDownloadCustomerApplication,
        handleDownloadCustomerProfile,
        handleDownloadIDs,
        handleReview,
        isPending,
        getIsDisabled,
    }
}
