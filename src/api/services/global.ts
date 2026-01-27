import api from ".."
import type { GetBrokerCodeBySubDomainFnResponse, GetBrokerCodeBySubDomainApiResponse } from "../types/broker"
import type { GetRatesApiResponse, ClosedPrices } from "../types/global"

export const getBrokerCodeBySubDomain = async (): Promise<GetBrokerCodeBySubDomainFnResponse> => {
    const { data } = await api.get<GetBrokerCodeBySubDomainApiResponse>("/broker/registry")
    const brokerData = (data?.data || null)
    if (!brokerData) throw new Error("Broker instance not found")

    return {
        _id: brokerData?.id || "",
        broker_code: brokerData?.code || 0,
    }
}

export const getClosedPrices = async (): Promise<ClosedPrices> => {
    const { data } = await api.get<GetRatesApiResponse>("/admin/get_rates")
    const closedPrices = data?.data?.closed_prices || []

    const pricesMap: ClosedPrices = {
        AU: 0,
        AG: 0,
        PT: 0,
        PD: 0,
    }

    closedPrices.forEach((price) => {
        if (price.name in pricesMap) {
            pricesMap[price.name as keyof ClosedPrices] = price.value
        }
    })

    return pricesMap
}