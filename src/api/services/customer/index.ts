import api from "@/api"
import type { RegisterAsCustomerPayload, RegisterAsCustomerResponse } from "@/api/types/customer"

export const registerAsCustomer = async (payload: RegisterAsCustomerPayload) => {
    const { data } = await api.post<RegisterAsCustomerResponse>("/client/register", payload)
    return data
}