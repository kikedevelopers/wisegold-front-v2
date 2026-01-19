import { z } from "zod"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useCustomerProfileFormStore } from "../../../hooks/useCustomerProfileForm.store"
import { useShallow } from "zustand/shallow"
import { useEffect } from "react"
import { getCountryCallingCodes } from "@/utils/countries"
import { phoneNumberSchema } from "@/shared/phoneNumber.shema"

const createStepPhoneSchema = () => {
    return z.object({
        home_phone: phoneNumberSchema,
        mobile_phone: phoneNumberSchema,
        work_phone: phoneNumberSchema.nullish(),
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
            home_phone: (home_phone || undefined),
            mobile_phone: (mobile_phone || undefined),
            work_phone: (work_phone || undefined),
        },
        mode: "onSubmit"
    })

    const handleStepSubmit = handleSubmit((data) => {
        setStepPhone(data)
        setStepActive(3)
    })

    useEffect(() => {
        if (country_residency && !mobile_phone && !work_phone && !home_phone) {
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
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    return {
        control,
        errors,
        handleStepSubmit,
    }
}