import { getCities } from "@/utils/countries"

export const useCitySearch = () => {
    const cities = getCities()

    return {
        cities,
    }
}