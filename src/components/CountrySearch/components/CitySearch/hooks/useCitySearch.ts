import { getCities } from "@/utils/countries"
import { useMemo } from "react"

export const useCitySearch = (countryCode?: string, stateCode?: string) => {
    const cities = useMemo(() => getCities(countryCode, stateCode), [countryCode, stateCode])

    return {
        cities,
    }
}