import { useState, useCallback } from "react"
import { useParams, useNavigate } from "react-router"
import { useEffect } from "react"
import { useAccountProfileStore } from "../store/useAccountProfile.store"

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

const mockAccountData: AccountProfileData = {
    accountOwner: "Dr. Jean Paul Sartre",
    accountType: "Individual Account",
    accountNumber: "4585645",
    dateOfBirth: "1905-06-21",
    sin: "1245358R",
    secondaryIdType: "Passport",
    secondaryIdNumber: "425486",
    secondaryIdExpiration: "2025-12-24",
    email: "paul1970@wise.gold",
    mobilePhone: "(+57) 3154896589",
    workPhone: "(+57) 3154896589",
    homePhone: "(+57) 3154896589",
    countryOfCitizenship: "France",
    countryOfResidency: "France",
    state: "Paris",
    city: "Paris",
    physicalAddress: "Av. Caracas 19-54 Centro",
    zipCode: "542562",
    monthEndStatements: {
        customerOnlineAccess: false,
        retailDealerPrintout: false,
    },
    accountDocuments: {
        completedDocsAttached: false,
        submittingElectronically: false,
    },
    feesCharges: {
        feePurchase: "",
        feeSales: "",
    },
    specialInstructions: "",
}

export const useAccountProfileLogic = () => {
    const { accountId } = useParams<{ accountId: string }>()
    const navigate = useNavigate()
    const { setAccountId, closeProfile } = useAccountProfileStore()
    const [accountData, setAccountData] = useState<AccountProfileData>(mockAccountData)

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
        setAccountData((prev) => ({
            ...prev,
            monthEndStatements: { ...prev.monthEndStatements, customerOnlineAccess: checked },
        }))
    }, [])

    const handleRetailDealerPrintoutChange = useCallback((checked: boolean) => {
        setAccountData((prev) => ({
            ...prev,
            monthEndStatements: { ...prev.monthEndStatements, retailDealerPrintout: checked },
        }))
    }, [])

    const handleCompletedDocsChange = useCallback((checked: boolean) => {
        setAccountData((prev) => ({
            ...prev,
            accountDocuments: { ...prev.accountDocuments, completedDocsAttached: checked },
        }))
    }, [])

    const handleSubmittingElectronicallyChange = useCallback((checked: boolean) => {
        setAccountData((prev) => ({
            ...prev,
            accountDocuments: { ...prev.accountDocuments, submittingElectronically: checked },
        }))
    }, [])

    const handleFeePurchaseChange = useCallback((value: string) => {
        setAccountData((prev) => ({
            ...prev,
            feesCharges: { ...prev.feesCharges, feePurchase: value },
        }))
    }, [])

    const handleFeeSalesChange = useCallback((value: string) => {
        setAccountData((prev) => ({
            ...prev,
            feesCharges: { ...prev.feesCharges, feeSales: value },
        }))
    }, [])

    const handleInstructionsChange = useCallback((value: string) => {
        setAccountData((prev) => ({ ...prev, specialInstructions: value }))
    }, [])

    const handleViewDocuments = useCallback(() => {
        console.log("View documents clicked")
    }, [])

    const handleDownloadDocuments = useCallback(() => {
        console.log("Download documents clicked")
    }, [])

    return {
        accountId,
        accountData,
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
