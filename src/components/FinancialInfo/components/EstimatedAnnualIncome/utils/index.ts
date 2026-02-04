import annualIncomeData from "../annual_income.json"

export interface AnnualIncomeOption {
    name: string
    value: string
}

const annualIncomeOptions: AnnualIncomeOption[] = annualIncomeData

export const getAnnualIncomeLabel = (value: string): string => {
    const option = annualIncomeOptions.find((item) => item.value === value)
    return option?.name || value
}

export const getAnnualIncomeOption = (value: string): AnnualIncomeOption | undefined => {
    return annualIncomeOptions.find((item) => item.value === value)
}

export const getAllAnnualIncomeOptions = (): AnnualIncomeOption[] => {
    return annualIncomeOptions
}
