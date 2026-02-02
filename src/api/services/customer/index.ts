import api from "@/api"
import type {
    RegisterAsCustomerPayload,
    RegisterAsCustomerResponse,
    RegisterCustomerProfileStepOnePayload,
    RegisterCustomerProfileStepOneResponse,
    RegisterCustomerProfileStepTwoPayload,
    RegisterCustomerProfileStepTwoResponse,
    RegisterCustomerProfileStepThreePayload,
    RegisterCustomerProfileStepThreeResponse
} from "@/api/types/customer"

export const registerAsCustomer = async (payload: RegisterAsCustomerPayload) => {
    const { data } = await api.post<RegisterAsCustomerResponse>("/client/register", payload)
    return data
}

export const registerCustomerProfileStepOne = async (payload: RegisterCustomerProfileStepOnePayload) => {
    const { data } = await api.post<RegisterCustomerProfileStepOneResponse>("/client/register/step_one", payload)
    return data
}

export const registerCustomerProfileStepTwo = async (payload: RegisterCustomerProfileStepTwoPayload) => {
    const { data } = await api.post<RegisterCustomerProfileStepTwoResponse>("/client/register/step_two", payload)
    return data
}

export const registerCustomerProfileStepThree = async (payload: RegisterCustomerProfileStepThreePayload) => {
    const { data } = await api.post<RegisterCustomerProfileStepThreeResponse>("/client/register/step_three", payload)
    return data
}