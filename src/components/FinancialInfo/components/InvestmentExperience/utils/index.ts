import investmentExperienceData from "../investment_experience.json"

export interface InvestmentExperienceOption {
    name: string
    value: string
}

const investmentExperienceOptions: InvestmentExperienceOption[] = investmentExperienceData

export const getInvestmentExperienceLabel = (value: string): string => {
    const option = investmentExperienceOptions.find((item) => item.value === value)
    return option?.name || value
}

export const getInvestmentExperienceOption = (value: string): InvestmentExperienceOption | undefined => {
    return investmentExperienceOptions.find((item) => item.value === value)
}

export const getInvestmentExperienceLabels = (values: string[]): string[] => {
    return values.map((value) => getInvestmentExperienceLabel(value))
}

export const getAllInvestmentExperienceOptions = (): InvestmentExperienceOption[] => {
    return investmentExperienceOptions
}
