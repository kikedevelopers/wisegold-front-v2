import api from "@/api"
import type { ListApplicationAccountPendingResponse, GetGeneralStatusAccountsApiResponse, AccountHoldings, Client } from "@/api/types/broker"
import { listClientsResponseSchema, transformClientData } from "./schemas/listClientsSchema"
import { accountByIdResponseSchema, transformAccountByIdData, type AccountByIdTransformed } from "./schemas/accountByIdSchema"
import { brokerClientDetailsResponseSchema, transformBrokerClientDetailsData, type BrokerClientDetailsTransformed } from "./schemas/brokerClientDetailsSchema"

export const listApplicationAccountPendingByBroker = async () => {
    try {
        const { data } = await api.get<ListApplicationAccountPendingResponse>("/broker/list_application_account_pending_by_broker")
        return data.data
    } catch {
        return []
    }
}

export const listClients = async (): Promise<Client[]> => {
    const { data } = await api.get("/broker/list_client")
    const parsed = listClientsResponseSchema.parse(data)
    return transformClientData(parsed.data)
}

export const getGeneralStatusAccounts = async (): Promise<AccountHoldings> => {
    const { data } = await api.get<GetGeneralStatusAccountsApiResponse>("/account/general_status_accounts_by_broker_session")
    const apiData = data?.data

    return {
        balance: {
            AU: apiData?.balance?.AU ?? 0,
            AG: apiData?.balance?.AG ?? 0,
            PT: apiData?.balance?.PT ?? 0,
            PD: apiData?.balance?.PD ?? 0,
            USD: apiData?.balance?.USD ?? 0,
        },
        metrics: {
            marketValueAccount: apiData?.all_metrics?.market_value_account ?? 0,
            outstandingFinancingBalance: apiData?.all_metrics?.outstanding_financing_balance ?? 0,
            netEquityAtMarket: apiData?.all_metrics?.net_equity_at_market ?? 0,
            excessEquityValue: apiData?.all_metrics?.excess_equity_value ?? 0,
        },
    }
}

export const getAccountById = async (id: string): Promise<AccountByIdTransformed> => {
    const { data } = await api.get(`/account/get_general_broker_status_account_by_id/${id}`)
    const parsed = accountByIdResponseSchema.parse(data)
    return transformAccountByIdData(parsed.data)
}

export const getBrokerClientDetails = async (id: string): Promise<BrokerClientDetailsTransformed> => {
    try {
        const { data } = await api.get(`/broker/get_broker_client_details/${id}`)
        console.log(data)
        const parsed = brokerClientDetailsResponseSchema.parse(data)

        return transformBrokerClientDetailsData(parsed.data)
    } catch (error) {
        console.log(error)
    }
}
