import api from "@/api"
import type { ListAdminCustomersResponse } from "@/api/types/admin/ListCustomers"
import {
    listCustomersResponseSchema,
    transformCustomersData,
} from "./schemas/listCustomersSchema"
import {
    listIdentityValidationResponseSchema,
    transformIdentityValidationData,
    type IdentityValidationTransformed,
} from "./schemas/listIdentityValidationSchema"
import {
    identityValidationByIdResponseSchema,
    transformIdentityValidationByIdData,
    type IdentityValidationByIdTransformed,
} from "./schemas/identityValidationByIdSchema"
import {
    submitIdentityValidationRequestSchema,
    submitIdentityValidationResponseSchema,
    type SubmitIdentityValidationRequest,
    type SubmitIdentityValidationResponse,
} from "./schemas/submitIdentityValidationSchema"
import {
    listAccountApplicationsResponseSchema,
    transformAccountApplicationsData,
    type AccountApplicationTransformed,
} from "./schemas/listAccountApplicationsSchema"
import {
    accountStatusByIdResponseSchema,
    transformAccountStatusData,
    type AccountStatusTransformed,
} from "./schemas/accountStatusByIdSchema"
import {
    apertureFileRequestSchema,
    apertureFileResponseSchema,
    transformApertureFileData,
    type ApertureFileRequest,
} from "./schemas/apertureFileSchema"
import {
    ratesResponseSchema,
    transformRatesData,
    type RatesTransformed,
} from "./schemas/ratesSchema"
import {
    clientDetailsByIdResponseSchema,
    transformClientDetailsData,
    type ClientDetailsTransformed,
} from "./schemas/clientDetailsByIdSchema"
import {
    simpleBalanceByIdResponseSchema,
    transformSimpleBalanceData,
    type SimpleBalanceTransformed,
} from "./schemas/simpleBalanceByIdSchema"
import {
    dayEndReportResponseSchema,
    transformDayEndReportData,
    type DayEndReportRowTransformed,
} from "./schemas/dayEndReportSchema"
import {
    fundsRequestSchema,
    fundsResponseSchema,
    type FundsRequest,
    type FundsResponse,
} from "./schemas/fundsSchema"
import {
    tradeAssetRequestSchema,
    tradeAssetResponseSchema,
    type TradeAssetRequest,
    type TradeAssetResponse,
} from "./schemas/tradeAssetSchema"

export const listIdentityValidations = async (): Promise<IdentityValidationTransformed[]> => {
    const { data } = await api.get("/admin/request/list_identity_validation")
    const parsed = listIdentityValidationResponseSchema.parse(data)
    return transformIdentityValidationData(parsed.data)
}

export const getIdentityValidationById = async (
    id: string
): Promise<IdentityValidationByIdTransformed> => {
    const { data } = await api.get(`/admin/request/request_identity_validation_by_id/${id}`)
    const parsed = identityValidationByIdResponseSchema.parse(data)
    return transformIdentityValidationByIdData(parsed.data)
}

export const submitIdentityValidation = async (
    payload: SubmitIdentityValidationRequest
): Promise<SubmitIdentityValidationResponse> => {
    const validatedPayload = submitIdentityValidationRequestSchema.parse(payload)
    const { data } = await api.post("/admin/request/submit_identity_validation", validatedPayload)
    return submitIdentityValidationResponseSchema.parse(data)
}

export const listAccountApplications = async (): Promise<AccountApplicationTransformed[]> => {
    const { data } = await api.get("/admin/list_application_account_pending_admin")
    const parsed = listAccountApplicationsResponseSchema.parse(data)
    return transformAccountApplicationsData(parsed.data)
}

export const getAccountStatusById = async (id: string): Promise<AccountStatusTransformed> => {
    const { data } = await api.get(`/admin/get_general_admin_status_account_user_by_id/${id}`)
    const result = accountStatusByIdResponseSchema.safeParse(data)
    if (!result.success) {
        console.error("[getAccountStatusById] Zod validation errors:", JSON.stringify(result.error.issues, null, 2))
        throw new Error(`Schema validation failed: ${result.error.issues.map((i) => `${i.path.join(".")} - ${i.message}`).join("; ")}`)
    }
    return transformAccountStatusData(result.data.data)
}

export const getApertureFile = async (payload: ApertureFileRequest): Promise<string> => {
    const validatedPayload = apertureFileRequestSchema.parse(payload)
    const { data } = await api.post("/admin/get_aperture_file", validatedPayload)
    const parsed = apertureFileResponseSchema.parse(data)
    return transformApertureFileData(parsed)
}

export const listAdminCustomers = async (): Promise<ListAdminCustomersResponse> => {
    try {
        const { data } = await api.get("/client/list_client_admin/false")
        const parsed = listCustomersResponseSchema.parse(data)
        return transformCustomersData(parsed.data)
    } catch (error) {
        console.error("[listAdminCustomers] Error fetching customers:", error)
        return []
    }
}

export const getRates = async (): Promise<RatesTransformed> => {
    const { data } = await api.get("/admin/get_rates")
    const parsed = ratesResponseSchema.parse(data)
    return transformRatesData(parsed.data)
}

export const getClientDetailsById = async (
    customerId: string
): Promise<ClientDetailsTransformed> => {
    const { data } = await api.get(`/admin/get_admin_client_details_by_id/${customerId}`)
    const result = clientDetailsByIdResponseSchema.safeParse(data)

    if (!result.success) {
        console.error("[getClientDetailsById] Zod validation errors:", JSON.stringify(result.error.issues, null, 2))
        console.error("[getClientDetailsById] Raw data received:", JSON.stringify(data, null, 2))
        throw new Error(`Schema validation failed: ${result.error.issues.map((i) => `${i.path.join(".")} - ${i.message}`).join("; ")}`)
    }

    return transformClientDetailsData(result.data.data)
}

export const getSimpleBalanceById = async (
    accountId: string
): Promise<SimpleBalanceTransformed> => {
    const { data } = await api.get(`/transaction/simple_balance_by_id/${accountId}`)
    const result = simpleBalanceByIdResponseSchema.safeParse(data)

    if (!result.success) {
        console.error("[getSimpleBalanceById] Zod validation errors:", JSON.stringify(result.error.issues, null, 2))
        console.error("[getSimpleBalanceById] Raw data received:", JSON.stringify(data, null, 2))
        throw new Error(`Schema validation failed: ${result.error.issues.map((i) => `${i.path.join(".")} - ${i.message}`).join("; ")}`)
    }

    return transformSimpleBalanceData(result.data.data)
}

export const addFundsToAccount = async (payload: FundsRequest): Promise<FundsResponse> => {
    const validatedPayload = fundsRequestSchema.parse(payload)
    const { data } = await api.post("/transaction/add_funds_to_account", validatedPayload)
    return fundsResponseSchema.parse(data)
}

export const withdrawFundsFromAccount = async (payload: FundsRequest): Promise<FundsResponse> => {
    const validatedPayload = fundsRequestSchema.parse(payload)
    const { data } = await api.post("/transaction/withdraw_funds_to_account", validatedPayload)
    return fundsResponseSchema.parse(data)
}

export const tradeAsset = async (payload: TradeAssetRequest): Promise<TradeAssetResponse> => {
    const validatedPayload = tradeAssetRequestSchema.parse(payload)
    const { data } = await api.post("/transaction/trade_asset", validatedPayload)
    return tradeAssetResponseSchema.parse(data)
}

export const getDayEndReportByAccountId = async (
    accountId: string
): Promise<DayEndReportRowTransformed[]> => {
    const { data } = await api.get(`/transaction/day_end_report_by_account_id/${accountId}`)
    const result = dayEndReportResponseSchema.safeParse(data)

    if (!result.success) {
        console.error("[getDayEndReportByAccountId] Zod validation errors:", JSON.stringify(result.error.issues, null, 2))
        console.error("[getDayEndReportByAccountId] Raw data received:", JSON.stringify(data, null, 2))
        throw new Error(`Schema validation failed: ${result.error.issues.map((i) => `${i.path.join(".")} - ${i.message}`).join("; ")}`)
    }

    return transformDayEndReportData(result.data.data)
}
