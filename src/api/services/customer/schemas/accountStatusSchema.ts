import { z } from "zod"

const accountItemSchema = z.object({
    id: z.string(),
    is_primary: z.boolean(),
    number: z.number(),
    stages: z.array(z.number()),
    status: z.string(),
    type: z.string(),
})

export const accountStatusResponseSchema = z.object({
    data: z.object({
        active: z.array(accountItemSchema),
        pending: z.array(accountItemSchema),
    }),
    errors: z.array(z.unknown()),
    message: z.string(),
    status_code: z.number(),
})

export type AccountStatusResponse = z.infer<typeof accountStatusResponseSchema>

export interface TransformedAccountItem {
    id: string
    isPrimary: boolean
    number: number
    stages: number[]
    status: string
    type: string
    formattedType: string
}

export interface AccountStatusTransformed {
    activeAccounts: TransformedAccountItem[]
    pendingAccounts: TransformedAccountItem[]
    hasPendingAccounts: boolean
    hasActiveAccounts: boolean
}

const formatAccountType = (type: string): string => {
    const typeMap: Record<string, string> = {
        individual: "Individual",
        joint: "Joint",
        corporate: "Corporate",
    }
    return typeMap[type] || type.charAt(0).toUpperCase() + type.slice(1)
}

const transformAccountItem = (item: z.infer<typeof accountItemSchema>): TransformedAccountItem => ({
    id: item.id,
    isPrimary: item.is_primary,
    number: item.number,
    stages: item.stages,
    status: item.status,
    type: item.type,
    formattedType: formatAccountType(item.type),
})

export const transformAccountStatusData = (
    data: AccountStatusResponse["data"]
): AccountStatusTransformed => ({
    activeAccounts: data.active.map(transformAccountItem),
    pendingAccounts: data.pending.map(transformAccountItem),
    hasPendingAccounts: data.pending.length > 0,
    hasActiveAccounts: data.active.length > 0,
})
