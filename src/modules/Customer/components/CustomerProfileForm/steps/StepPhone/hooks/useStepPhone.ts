import type z from "zod"
import { createCustomerContactSchema } from "../../../schemas/customerProfile.schema"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useCustomerProfileFormStore } from "../../../hooks/useCustomerProfileForm.store"
import { useShallow } from "zustand/shallow"
import { useEffect } from "react"
import { getCountryCallingCodes } from "@/utils/countries"

const createStepPhoneSchema = () => {
    const schema = createCustomerContactSchema()
    return schema.pick({
        mobile_phone: true,
        work_phone: true,
        home_phone: true,
    })
}

type StepPhoneSchemaType = z.input<ReturnType<typeof createStepPhoneSchema>>

export const useStepPhone = () => {
    const stepPhoneSchema = createStepPhoneSchema()

    const { country_residency = null, home_phone = null, mobile_phone = null, work_phone = null } = useCustomerProfileFormStore(useShallow((state) => ({
        country_residency: state.customer_profile.contact.country_residency,
        home_phone: state.customer_profile.contact.home_phone,
        mobile_phone: state.customer_profile.contact.mobile_phone,
        work_phone: state.customer_profile.contact.work_phone,
    })))
    const setStepPhone = useCustomerProfileFormStore((state) => state.setStepPhone)
    const setStepActive = useCustomerProfileFormStore((state) => state.setStepActive)

    const {
        control,
        handleSubmit,
        formState: { errors },
        setValue,
    } = useForm<StepPhoneSchemaType>({
        resolver: zodResolver(stepPhoneSchema),
        defaultValues: {
            home_phone: (home_phone || null),
            mobile_phone: (mobile_phone || null),
            work_phone: (work_phone || null),
        },
        mode: "onSubmit"
    })

    const handleStepSubmit = handleSubmit((data) => {
        setStepPhone(data)
        setStepActive(3)
    })

    useEffect(() => {
        if (country_residency) {
            const countryCallingCode = getCountryCallingCodes().find((item) => item?.alpha === country_residency.alpha_2)
            const payload = {
                phone: "",
                alpha: (country_residency?.alpha_2 || ""),
                calling_code: (countryCallingCode?.calling_code || ""),
            }
            setValue("mobile_phone", payload)
            setValue("work_phone", payload)
            setValue("home_phone", payload)
        }
    }, [country_residency, setValue])

    return {
        control,
        errors,
        handleStepSubmit,
    }
}