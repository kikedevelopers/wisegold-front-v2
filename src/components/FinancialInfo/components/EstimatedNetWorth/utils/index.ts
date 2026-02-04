import netWorthData from "../net_worth.json"

export interface NetWorthOption {
    name: string
    value: string
}

const netWorthOptions: NetWorthOption[] = netWorthData

export const getNetWorthLabel = (value: string): string => {
    const option = netWorthOptions.find((item) => item.value === value)
    return option?.name || value
}

export const getNetWorthOption = (value: string): NetWorthOption | undefined => {
    return netWorthOptions.find((item) => item.value === value)
}

export const getAllNetWorthOptions = (): NetWorthOption[] => {
    return netWorthOptions
}
