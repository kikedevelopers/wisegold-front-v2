import { getCountryCallingCodes } from "@/utils/countries"
import { useCallback, useMemo } from "react"

export type PhoneNumberValue = {
    phone: string
    alpha: string
    calling_code: string
}

export interface UseInputNumberPhoneProps {
    value?: PhoneNumberValue | null
    onChange?: (value: PhoneNumberValue) => void
}

const DEFAULT_VALUE: PhoneNumberValue = {
    phone: "",
    alpha: "US",
    calling_code: "1",
}

export const useInputNumberPhone = (props: UseInputNumberPhoneProps) => {
    const { onChange, value } = props

    const countryCodes = useMemo(() => getCountryCallingCodes(), [])

    const currentValue = value ?? DEFAULT_VALUE

    const handleChange = useCallback((key: "phone" | "alpha", newValue: string) => {
        const updatedValue = { ...currentValue, [key]: newValue }

        if (key === "alpha") {
            const country = countryCodes.find((item) => item?.alpha === newValue)
            updatedValue.calling_code = country?.calling_code?.toString() ?? ""
        }

        onChange?.(updatedValue)
    }, [currentValue, countryCodes, onChange])

    return {
        countryCodes,
        currentValue,
        handleChange,
    }
}