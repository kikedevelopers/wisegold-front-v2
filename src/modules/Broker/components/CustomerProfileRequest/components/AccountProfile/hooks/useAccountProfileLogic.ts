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
}

export const useAccountProfileLogic = () => {
    const { accountId } = useParams<{ accountId: string }>()
    const navigate = useNavigate()
    const { setAccountId, closeProfile } = useAccountProfileStore()

    useEffect(() => {
        if (accountId) {
            setAccountId(accountId)
        }
    }, [accountId, setAccountId])

    const handleClose = () => {
        closeProfile()
        navigate("/customers")
    }

    const handleEditProfile = () => {
        console.log("Edit profile clicked for account:", accountId)
    }

    return {
        accountId,
        accountData: mockAccountData,
        handleClose,
        handleEditProfile,
    }
}
