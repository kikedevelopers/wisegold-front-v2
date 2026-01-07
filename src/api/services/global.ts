import api from ".."
import type { GetBrokerCodeBySubDomainFnResponse, GetBrokerCodeBySubDomainApiResponse } from "../types/broker"

export const getBrokerCodeBySubDomain = async (): Promise<GetBrokerCodeBySubDomainFnResponse> => {
    const { data } = await api.get<GetBrokerCodeBySubDomainApiResponse>("/broker/registry")
    const brokerData = (data?.data || null)
    if (!brokerData) throw new Error("Broker instance not found")

    return {
        _id: brokerData?.id || "",
        broker_code: brokerData?.code || 0,
    }
}