import sourceOfFundsData from "../source_of_funds.json"

export interface SourceOfFundsOption {
    name: string
    value: string
}

const sourceOfFundsOptions: SourceOfFundsOption[] = sourceOfFundsData

export const getSourceOfFundsLabel = (value: string): string => {
    const option = sourceOfFundsOptions.find((item) => item.value === value)
    return option?.name || value
}

export const getSourceOfFundsOption = (value: string): SourceOfFundsOption | undefined => {
    return sourceOfFundsOptions.find((item) => item.value === value)
}

export const getAllSourceOfFundsOptions = (): SourceOfFundsOption[] => {
    return sourceOfFundsOptions
}
