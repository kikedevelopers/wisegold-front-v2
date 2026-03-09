import { useCallback, useEffect, useMemo } from "react"
import { useParams, useNavigate } from "react-router"
import { useAccountProfileStore } from "../store/useAccountProfile.store"
import { useAccountById } from "./useAccountById"
import { useDownloadBase64File } from "@/hooks/useDownloadBase64File"
import { useMutation } from "@tanstack/react-query"
import { getApertureFile } from "@/api/services/admin"
import type { ApertureFileRequest } from "@/api/services/admin/schemas/apertureFileSchema"

interface AccountProfileData {
    accountOwner: string
    accountType: string
    accountNumber: string
    dateOfBirth: string
    sin: string
    secondaryIdType: string
    secondaryIdNumber: string
    secondaryIdExpiration: string
    email: string
    mobilePhone: string
    workPhone: string
    homePhone: string
    countryOfCitizenship: string
    countryOfResidency: string
    state: string
    city: string
    physicalAddress: string
    zipCode: string
    monthEndStatements: { customerOnlineAccess: boolean; retailDealerPrintout: boolean }
    accountDocuments: { completedDocsAttached: boolean; submittingElectronically: boolean }
    feesCharges: { feePurchase: string; feeSales: string }
    specialInstructions: string
}

export const useAccountProfileLogic = () => {
    const { accountId } = useParams<{ accountId: string }>()
    const navigate = useNavigate()
    const {
        setAccountId,
        closeProfile,
        toggleEditMode,
        monthEndStatements,
        accountDocuments,
        feesCharges,
        specialInstructions,
        setMonthEndStatements,
        setAccountDocuments,
        setFeesCharges,
        setSpecialInstructions,
    } = useAccountProfileStore()

    const { data: apiData, isLoading, error } = useAccountById(accountId)
    const apertureFileMutation = useMutation({
        mutationFn: (payload: ApertureFileRequest) => getApertureFile(payload),
    })
    const { downloadFile } = useDownloadBase64File()

    useEffect(() => {
        if (accountId) setAccountId(accountId)
    }, [accountId, setAccountId])

    const accountData: AccountProfileData | null = useMemo(() => {
        if (!apiData) return null
        return {
            accountOwner: apiData.owner.fullName,
            accountType: apiData.accountType,
            accountNumber: apiData.accountNumber.toString(),
            dateOfBirth: apiData.owner.dateOfBirth,
            sin: apiData.owner.sin,
            secondaryIdType: apiData.owner.secondaryIdType,
            secondaryIdNumber: apiData.owner.secondaryIdNumber,
            secondaryIdExpiration: apiData.owner.secondaryIdExpiration,
            email: apiData.owner.email,
            mobilePhone: apiData.owner.mobilePhone,
            workPhone: apiData.owner.workPhone,
            homePhone: apiData.owner.homePhone,
            countryOfCitizenship: apiData.owner.countryOfCitizenship,
            countryOfResidency: apiData.owner.countryOfResidency,
            state: apiData.owner.state,
            city: apiData.owner.city,
            physicalAddress: apiData.owner.physicalAddress,
            zipCode: apiData.owner.zipCode,
            monthEndStatements,
            accountDocuments,
            feesCharges,
            specialInstructions,
        }
    }, [apiData, monthEndStatements, accountDocuments, feesCharges, specialInstructions])

    const handleClose = useCallback(() => {
        closeProfile()
        navigate("/customers")
    }, [closeProfile, navigate])

    const handleEditProfile = useCallback(() => toggleEditMode(), [toggleEditMode])

    const handleCustomerOnlineAccessChange = useCallback(
        (checked: boolean) => setMonthEndStatements({ customerOnlineAccess: checked }),
        [setMonthEndStatements]
    )
    const handleRetailDealerPrintoutChange = useCallback(
        (checked: boolean) => setMonthEndStatements({ retailDealerPrintout: checked }),
        [setMonthEndStatements]
    )
    const handleCompletedDocsChange = useCallback(
        (checked: boolean) => setAccountDocuments({ completedDocsAttached: checked }),
        [setAccountDocuments]
    )
    const handleSubmittingElectronicallyChange = useCallback(
        (checked: boolean) => setAccountDocuments({ submittingElectronically: checked }),
        [setAccountDocuments]
    )
    const handleFeePurchaseChange = useCallback(
        (value: string) => setFeesCharges({ feePurchase: value }),
        [setFeesCharges]
    )
    const handleFeeSalesChange = useCallback(
        (value: string) => setFeesCharges({ feeSales: value }),
        [setFeesCharges]
    )
    const handleInstructionsChange = useCallback(
        (value: string) => setSpecialInstructions(value),
        [setSpecialInstructions]
    )
    const handleViewDocuments = useCallback(() => {
        console.log("View documents clicked")
    }, [])

    const handleDownloadDocuments = useCallback(async () => {
        if (!apiData || !accountId) return
        const downloads = []

        if (apiData.documents.acknowledgment) {
            downloads.push(
                apertureFileMutation
                    .mutateAsync({
                        account_id: accountId,
                        url: `${apiData.documents.acknowledgment.url}/${apiData.documents.acknowledgment.fileName}.${apiData.documents.acknowledgment.extension}`,
                    })
                    .then((base64) =>
                        downloadFile(base64, {
                            mimeType: "application/pdf",
                            fileName: `Acknowledgment_${apiData.accountNumber}.pdf`,
                        })
                    )
                    .catch((err) => console.error("Error downloading acknowledgment:", err))
            )
        }

        if (apiData.documents.customerApplication) {
            downloads.push(
                apertureFileMutation
                    .mutateAsync({
                        account_id: accountId,
                        url: `${apiData.documents.customerApplication.url}/${apiData.documents.customerApplication.fileName}.${apiData.documents.customerApplication.extension}`,
                    })
                    .then((base64) =>
                        downloadFile(base64, {
                            mimeType: "application/pdf",
                            fileName: `CustomerAccountApplication_${apiData.accountNumber}.pdf`,
                        })
                    )
                    .catch((err) => console.error("Error downloading customer application:", err))
            )
        }

        await Promise.all(downloads)
    }, [apiData, accountId, apertureFileMutation, downloadFile])

    return {
        apiData,
        accountId,
        accountData,
        isLoading,
        error,
        handleClose,
        handleEditProfile,
        handleCustomerOnlineAccessChange,
        handleRetailDealerPrintoutChange,
        handleCompletedDocsChange,
        handleSubmittingElectronicallyChange,
        handleFeePurchaseChange,
        handleFeeSalesChange,
        handleInstructionsChange,
        handleViewDocuments,
        handleDownloadDocuments,
    }
}
