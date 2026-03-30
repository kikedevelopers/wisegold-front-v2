import api from "@/api"
import {
    transactionDetailsByIdResponseSchema,
    transformTransactionDetailsData,
    type TransactionDetailsTransformed,
} from "./schemas/transactionDetailsByIdSchema"

export const getTransactionDetailsAccountById = async (
    accountId: string
): Promise<TransactionDetailsTransformed> => {
    const { data } = await api.get(`/account/get_transaction_details_account_by_id/${accountId}`)
    const result = transactionDetailsByIdResponseSchema.safeParse(data)

    if (!result.success) {
        console.error("[getTransactionDetailsAccountById] Zod validation errors:", JSON.stringify(result.error.issues, null, 2))
        console.error("[getTransactionDetailsAccountById] Raw data received:", JSON.stringify(data, null, 2))
        throw new Error(`Schema validation failed: ${result.error.issues.map((i) => `${i.path.join(".")} - ${i.message}`).join("; ")}`)
    }

    return transformTransactionDetailsData(result.data.data)
}
