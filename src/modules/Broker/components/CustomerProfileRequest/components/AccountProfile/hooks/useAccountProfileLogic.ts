import { useState, useCallback, useEffect, useMemo } from "react"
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
    monthEndStatements: {
        customerOnlineAccess: boolean
        retailDealerPrintout: boolean
    }
    accountDocuments: {
        completedDocsAttached: boolean
        submittingElectronically: boolean
    }
    feesCharges: {
        feePurchase: string
        feeSales: string
    }
    specialInstructions: string
}

export const useAccountProfileLogic = () => {
    const { accountId } = useParams<{ accountId: string }>()
    const navigate = useNavigate()
    const { setAccountId, closeProfile } = useAccountProfileStore()
    const { data: apiData, isLoading, error } = useAccountById(accountId)
    const apertureFileMutation = useMutation({
        mutationFn: (payload: ApertureFileRequest) => getApertureFile(payload),
    })
    const { downloadFile } = useDownloadBase64File()

    const [monthEndStatements, setMonthEndStatements] = useState({
        customerOnlineAccess: false,
        retailDealerPrintout: false,
    })
    const [accountDocuments, setAccountDocuments] = useState({
        completedDocsAttached: false,
        submittingElectronically: false,
    })
    const [feesCharges, setFeesCharges] = useState({
        feePurchase: "",
        feeSales: "",
    })
    const [specialInstructions, setSpecialInstructions] = useState("")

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

    useEffect(() => {
        if (accountId) {
            setAccountId(accountId)
        }
    }, [accountId, setAccountId])

    const handleClose = useCallback(() => {
        closeProfile()
        navigate("/customers")
    }, [closeProfile, navigate])

    const handleEditProfile = useCallback(() => {
        console.log("Edit profile clicked for account:", accountId)
    }, [accountId])

    const handleCustomerOnlineAccessChange = useCallback((checked: boolean) => {
        setMonthEndStatements((prev) => ({ ...prev, customerOnlineAccess: checked }))
    }, [])

    const handleRetailDealerPrintoutChange = useCallback((checked: boolean) => {
        setMonthEndStatements((prev) => ({ ...prev, retailDealerPrintout: checked }))
    }, [])

    const handleCompletedDocsChange = useCallback((checked: boolean) => {
        setAccountDocuments((prev) => ({ ...prev, completedDocsAttached: checked }))
    }, [])

    const handleSubmittingElectronicallyChange = useCallback((checked: boolean) => {
        setAccountDocuments((prev) => ({ ...prev, submittingElectronically: checked }))
    }, [])

    const handleFeePurchaseChange = useCallback((value: string) => {
        setFeesCharges((prev) => ({ ...prev, feePurchase: value }))
    }, [])

    const handleFeeSalesChange = useCallback((value: string) => {
        setFeesCharges((prev) => ({ ...prev, feeSales: value }))
    }, [])

    const handleInstructionsChange = useCallback((value: string) => {
        setSpecialInstructions(value)
    }, [])

    const handleViewDocuments = useCallback(() => {
        console.log("View documents clicked")
    }, [])

    const handleDownloadDocuments = useCallback(async () => {
        if (!apiData || !accountId) return

        const downloadPromises = []

        if (apiData.documents.acknowledgment) {
            const acknowledgmentPromise = apertureFileMutation
                .mutateAsync({
                    account_id: accountId,
                    url: `${apiData.documents.acknowledgment.url}/${apiData.documents.acknowledgment.fileName}.${apiData.documents.acknowledgment.extension}`,
                })
                .then((base64) => {
                    downloadFile(base64, {
                        mimeType: "application/pdf",
                        fileName: `Acknowledgment_${apiData.accountNumber}.pdf`,
                    })
                })
                .catch((error) => {
                    console.error("Error downloading acknowledgment:", error)
                })

            downloadPromises.push(acknowledgmentPromise)
        }

        if (apiData.documents.customerApplication) {
            const customerAppPromise = apertureFileMutation
                .mutateAsync({
                    account_id: accountId,
                    url: `${apiData.documents.customerApplication.url}/${apiData.documents.customerApplication.fileName}.${apiData.documents.customerApplication.extension}`,
                })
                .then((base64) => {
                    downloadFile(base64, {
                        mimeType: "application/pdf",
                        fileName: `CustomerAccountApplication_${apiData.accountNumber}.pdf`,
                    })
                })
                .catch((error) => {
                    console.error("Error downloading customer application:", error)
                })

            downloadPromises.push(customerAppPromise)
        }

        await Promise.all(downloadPromises)
    }, [apiData, accountId, apertureFileMutation, downloadFile])

    return {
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
