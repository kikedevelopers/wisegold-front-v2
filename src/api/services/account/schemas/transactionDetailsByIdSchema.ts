import { z } from "zod"

const assignmentSchema = z.object({
    id: z.string().optional().default(""),
    user_type: z.string().optional().default(""),
    username: z.string().optional().default(""),
}).passthrough().nullable()

const feeChargesSchema = z.object({
    purchase: z.number().optional().default(0),
    sales: z.number().optional().default(0),
}).passthrough()

const balanceSnapshotSchema = z.object({
    after: z.record(z.string(), z.number()).optional().default({}),
    before: z.record(z.string(), z.number()).optional().default({}),
}).passthrough()

const createdBySchema = z.object({
    user_id: z.string().optional().default(""),
    user_type: z.string().optional().default(""),
}).passthrough()

const pricingSnapshotSchema = z.object({
    account_id: z.string().optional().default(""),
    asset: z.string().optional().default(""),
    broker_fee: z.number().optional().default(0),
    broker_fee_pct: z.number().optional().default(0),
    price_oz: z.number().optional().default(0),
    price_oz_process: z.number().optional().default(0),
    quantity_oz: z.number().optional().default(0),
    sub_total: z.number().optional().default(0),
    total: z.number().optional().default(0),
    type_transaction: z.string().optional().default(""),
}).passthrough().nullable()

const metalTransactionSchema = z.object({
    _id: z.string().optional().default(""),
    asset: z.string().nullable().optional(),
    balance_snapshot: balanceSnapshotSchema.optional().default({ after: {}, before: {} }),
    created_at: z.string().optional().default(""),
    created_by: createdBySchema.optional().default({ user_id: "", user_type: "" }),
    pricing_snapshot: pricingSnapshotSchema.optional(),
    reviewed_by: z.unknown().nullable().optional(),
    status: z.string().optional().default(""),
    total: z.number().optional().default(0),
    transaction_code: z.string().optional().default(""),
    type: z.string().optional().default(""),
    updated_at: z.string().optional().default(""),
}).passthrough()

const ownerInformationSchema = z.object({
    email: z.string().optional().default(""),
    id: z.string().optional().default(""),
    is_primary: z.boolean().optional().default(false),
    username: z.string().optional().default(""),
}).passthrough()

const portfolioItemSchema = z.object({
    cost: z.number().optional().default(0),
    symbol: z.string().optional().default(""),
    total_ounces: z.number().optional(),
    total: z.number().optional(),
}).passthrough()

const transactionDetailDataSchema = z.object({
    account_id: z.string(),
    account_number: z.string().optional().default(""),
    account_type: z.string().optional().default(""),
    assignment: z.array(assignmentSchema).optional().default([]),
    created_at: z.string().optional().default(""),
    fee_charges: feeChargesSchema.optional().default({ purchase: 0, sales: 0 }),
    metals_transactions: z.array(metalTransactionSchema).optional().default([]),
    owners_information: z.array(ownerInformationSchema).optional().default([]),
    portfolio: z.array(portfolioItemSchema).optional().default([]),
}).passthrough()

export const transactionDetailsByIdResponseSchema = z.object({
    data: transactionDetailDataSchema,
    errors: z.array(z.unknown()).optional().default([]),
    message: z.string().optional().default(""),
    status_code: z.number().optional().default(200),
})

export const transformTransactionDetailsData = (
    data: z.infer<typeof transactionDetailsByIdResponseSchema>["data"]
) => {
    return {
        account_id: data.account_id,
        account_number: data.account_number,
        account_type: data.account_type,
        assignment: data.assignment.filter((item) => item !== null).map((item) => ({
            id: item!.id,
            user_type: item!.user_type,
            username: item!.username,
        })),
        created_at: data.created_at,
        fee_charges: {
            purchase: data.fee_charges.purchase,
            sales: data.fee_charges.sales,
        },
        metals_transactions: data.metals_transactions.map((transaction) => ({
            _id: transaction._id,
            asset: transaction.asset,
            balance_snapshot: transaction.balance_snapshot,
            created_at: transaction.created_at,
            created_by: transaction.created_by,
            pricing_snapshot: transaction.pricing_snapshot,
            reviewed_by: transaction.reviewed_by,
            status: transaction.status,
            total: transaction.total,
            transaction_code: transaction.transaction_code,
            type: transaction.type,
            updated_at: transaction.updated_at,
        })),
        owners_information: data.owners_information.map((owner) => ({
            email: owner.email,
            id: owner.id,
            is_primary: owner.is_primary,
            username: owner.username,
        })),
        portfolio: data.portfolio.map((item) => ({
            cost: item.cost,
            symbol: item.symbol,
            total_ounces: item.total_ounces,
            total: item.total,
        })),
    }
}

export type TransactionDetailsTransformed = ReturnType<typeof transformTransactionDetailsData>

export interface TransactionTableRow {
    id: string
    date: string
    trade_id: string
    product: string
    type: string
    quantity: number
    price: number
    product_settlement: number
    intermediary_fees: number
    total_cash_outflow: number
    balances: {
        gold: number
        silver: number
        platinum: number
        palladium: number
        usd_ofb: number
    }
}

export const transformMetalsTransactionsForTable = (
    metals_transactions: TransactionDetailsTransformed["metals_transactions"]
): TransactionTableRow[] => {
    let runningUsdBalance = 0

    return metals_transactions.map((t) => {
        const total = t.total ?? 0

        // Running USD/OFB balance calculated manually because balance_snapshot.after["USD"]
        // is not reliable across all transactions in the API response.
        // add_funds / sell / DEB → credit (add to balance)
        // buy → debit (subtract from balance)
        if (t.type === "buy") {
            runningUsdBalance -= total
        } else {
            // add_funds, sell, DEB all increase the USD balance
            runningUsdBalance += total
        }

        return {
            id: t._id,
            date: t.created_at,
            trade_id: t.transaction_code,
            product: t.asset ?? "-",
            type: t.type,
            quantity: t.pricing_snapshot?.quantity_oz ?? 0,
            price: t.pricing_snapshot?.price_oz_process ?? 0,
            product_settlement: t.pricing_snapshot?.sub_total ?? 0,
            intermediary_fees: t.pricing_snapshot?.broker_fee ?? 0,
            total_cash_outflow: total,
            balances: {
                gold: t.balance_snapshot?.after?.["AU"] ?? 0,
                silver: t.balance_snapshot?.after?.["AG"] ?? 0,
                platinum: t.balance_snapshot?.after?.["PT"] ?? 0,
                palladium: t.balance_snapshot?.after?.["PD"] ?? 0,
                usd_ofb: runningUsdBalance,
            },
        }
    })
}
