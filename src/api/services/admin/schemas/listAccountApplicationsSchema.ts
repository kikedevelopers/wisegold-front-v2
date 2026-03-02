import { z } from "zod"

const accountApplicationItemSchema = z.object({
    account_id: z.string(),
    broker_id: z.string(),
    broker_name: z.string(),
    created_at: z.string(),
    names: z.array(
        z.object({
            client_info: z.object({
                first_name: z.string(),
                full_name: z.string(),
                last_name: z.string(),
            }),
            is_primary: z.boolean(),
        })
    ),
    number: z.number(),
    profile_application: z.object({
        created_at: z.string().nullable(),
    }),
    status: z.string(),
    type: z.string(),
})

export const listAccountApplicationsResponseSchema = z.object({
    data: z.array(accountApplicationItemSchema),
    errors: z.array(z.unknown()),
    message: z.string(),
    status_code: z.number(),
})

export const transformAccountApplicationsData = (
    data: z.infer<typeof listAccountApplicationsResponseSchema>["data"]
) => {
    return data.map((item) => {
        const primaryName = item.names.find((n) => n.is_primary)?.client_info.full_name || ""
        
        return {
            accountId: item.account_id,
            brokerId: item.broker_id,
            brokerName: item.broker_name,
            clientName: primaryName,
            accountNumber: item.number.toString(),
            accountType: item.type,
            status: item.status,
            createdAt: item.created_at,
        }
    })
}

export type AccountApplicationTransformed = ReturnType<
    typeof transformAccountApplicationsData
>[number]
