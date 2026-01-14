import { getStates } from "@/utils/countries"
import { useMemo } from "react"

export const useStateSearch = (countryCode?: string) => {
    const states = useMemo(() => getStates(countryCode), [countryCode])

    return {
        states,
    }
}