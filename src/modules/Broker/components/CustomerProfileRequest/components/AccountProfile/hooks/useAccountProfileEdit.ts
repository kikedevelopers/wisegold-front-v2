import { useCallback, useEffect } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { useAccountProfileStore } from "../store/useAccountProfile.store"
import type { AccountByIdTransformed } from "@/api/services/broker/schemas/accountByIdSchema"

const accountProfileEditSchema = z.object({
    dateOfBirth: z.string().min(1, "Date of birth is required"),
    sin: z.string().min(1, "SIN is required"),
    secondaryIdType: z.string().min(1, "Secondary ID type is required"),
    secondaryIdNumber: z.string().min(1, "Secondary ID number is required"),
    secondaryIdExpiration: z.string().min(1, "Expiration date is required"),
    email: z.string().email("Invalid email format"),
    mobilePhone: z.string().min(1, "Mobile phone is required"),
    workPhone: z.string().min(1, "Work phone is required"),
    homePhone: z.string().min(1, "Home phone is required"),
    countryOfCitizenship: z.string().min(1, "Country of citizenship is required"),
    countryOfResidency: z.string().min(1, "Country of residency is required"),
    state: z.string().min(1, "State is required"),
    city: z.string().min(1, "City is required"),
    physicalAddress: z.string().min(1, "Physical address is required"),
    zipCode: z.string().min(1, "Zip code is required"),
})

export type AccountProfileEditFormData = z.infer<typeof accountProfileEditSchema>

const buildDefaultValues = (data: AccountByIdTransformed): AccountProfileEditFormData => ({
    dateOfBirth: data.owner.dateOfBirth,
    sin: data.owner.sin,
    secondaryIdType: data.owner.secondaryIdType,
    secondaryIdNumber: data.owner.secondaryIdNumber,
    secondaryIdExpiration: data.owner.secondaryIdExpiration,
    email: data.owner.email,
    mobilePhone: data.owner.mobilePhone,
    workPhone: data.owner.workPhone,
    homePhone: data.owner.homePhone,
    countryOfCitizenship: data.owner.countryOfCitizenship,
    countryOfResidency: data.owner.countryOfResidency,
    state: data.owner.state,
    city: data.owner.city,
    physicalAddress: data.owner.physicalAddress,
    zipCode: data.owner.zipCode,
})

export const useAccountProfileEdit = (apiData: AccountByIdTransformed | undefined) => {
    const { isEditMode, setEditMode } = useAccountProfileStore()

    const { control, handleSubmit, reset, formState: { errors, isValid } } = useForm<AccountProfileEditFormData>({
        resolver: zodResolver(accountProfileEditSchema),
        mode: "onChange",
    })

    useEffect(() => {
        if (apiData) {
            reset(buildDefaultValues(apiData))
        }
    }, [apiData, reset])

    const handleSaveEdit = handleSubmit(() => {
        setEditMode(false)
    })

    const handleCancelEdit = useCallback(() => {
        if (apiData) reset(buildDefaultValues(apiData))
        setEditMode(false)
    }, [apiData, reset, setEditMode])

    return {
        control,
        errors,
        isValid,
        isEditMode,
        handleSaveEdit,
        handleCancelEdit,
    }
}
