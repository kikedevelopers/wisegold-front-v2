import { getStates } from "@/utils/countries"

export const useStateSearch = () => {
    const states = getStates()

    return {
        states,
    }
}