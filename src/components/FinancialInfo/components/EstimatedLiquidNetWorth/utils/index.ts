import liquidNetWorthData from "../liquid_net_worth.json"

export interface LiquidNetWorthOption {
    name: string
    value: string
}

const liquidNetWorthOptions: LiquidNetWorthOption[] = liquidNetWorthData

export const getLiquidNetWorthLabel = (value: string): string => {
    const option = liquidNetWorthOptions.find((item) => item.value === value)
    return option?.name || value
}

export const getLiquidNetWorthOption = (value: string): LiquidNetWorthOption | undefined => {
    return liquidNetWorthOptions.find((item) => item.value === value)
}

export const getAllLiquidNetWorthOptions = (): LiquidNetWorthOption[] => {
    return liquidNetWorthOptions
}
