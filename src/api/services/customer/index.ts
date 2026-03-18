import api from "@/api"
import type {
    RegisterAsCustomerPayload,
    RegisterAsCustomerResponse,
    RegisterCustomerProfileStepOnePayload,
    RegisterCustomerProfileStepOneResponse,
    RegisterCustomerProfileStepTwoPayload,
    RegisterCustomerProfileStepTwoResponse,
    RegisterCustomerProfileStepThreePayload,
    RegisterCustomerProfileStepThreeResponse,
    AddRequestIdentityPayload,
    AddRequestIdentityResponse,
    AddDocumentIdentificationPayload,
    AddDocumentIdentificationResponse,
    GetStatementsAgreementsResponse,
    RegisterAccountPayload,
    RegisterAccountResponse,
    AccountStatusResponse,
    ConfirmStageTwoPayload,
    ConfirmStageTwoResponse,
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

export const addRequestIdentity = async (payload: AddRequestIdentityPayload) => {
    const { data } = await api.post<AddRequestIdentityResponse>("/client/add_request_identity", payload)
    return data
}

export const addDocumentIdentification = async (payload: AddDocumentIdentificationPayload) => {
    const { data } = await api.post<AddDocumentIdentificationResponse>("/client/add_document_identification", payload)
    return data
}

export const getStatementsAgreements = async () => {
    const { data } = await api.get<GetStatementsAgreementsResponse>("/broker/get_statements_agreements_by_user")
    return data
}

export const getAccountStatusById = async (accountId: string) => {
    const { data } = await api.get(`/account/get_account_status_by_id/${accountId}`)
    return data
}

export const getGeneralStatus = async () => {
    const { data } = await api.get<AccountStatusResponse>("/account/get_general_status")
    return data
}

export const getClientInformation = async () => {
    const { data } = await api.get("/client/get_information_client")
    return data
}

export const registerAccount = async (payload: RegisterAccountPayload) => {
    const { data } = await api.post<RegisterAccountResponse>("/account/register", { ...payload, account_type: (payload.account_type === "corporate") ? "corporative" : payload.account_type })
    return data
}

export const confirmStageTwo = async (payload: ConfirmStageTwoPayload) => {
    const { data } = await api.post<ConfirmStageTwoResponse>("/account/confirm_stage_two", payload)
    return data
}