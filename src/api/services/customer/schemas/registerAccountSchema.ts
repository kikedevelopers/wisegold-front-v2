import { z } from "zod"
import type { AccountTypeValue } from "@/utils/account_types"

const baseRegisterAccountSchema = z.object({
    type_user: z.literal("primary"),
    account_type: z.enum(["individual", "joint", "corporate"]),
    email_invitations: z.array(z.string().email()),
    corporative_information: z.record(z.string(), z.unknown()),
    ip_address: z.union([
        z.string().trim().ipv4({ message: "Invalid IP address" }),
        z.string().trim().ipv6({ message: "Invalid IP address" }),
    ]),
    signature: z.string().trim().min(1, "Signature is required"),
})

export const createRegisterAccountSchema = (accountType: AccountTypeValue) => {
    return baseRegisterAccountSchema.superRefine((data, ctx) => {
        if (data.account_type !== accountType) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "Account type mismatch",
                path: ["account_type"],
            })
        }

        if (accountType === "joint") {
            if (data.email_invitations.length === 0) {
                ctx.addIssue({
                    code: z.ZodIssueCode.custom,
                    message: "At least one email invitation is required for joint accounts",
                    path: ["email_invitations"],
                })
            }
        }

        if (accountType === "corporate") {
            if (Object.keys(data.corporative_information).length === 0) {
                ctx.addIssue({
                    code: z.ZodIssueCode.custom,
                    message: "Corporate information is required for corporate accounts",
                    path: ["corporative_information"],
                })
            }
        }
    })
}

export type RegisterAccountSchemaType = z.infer<typeof baseRegisterAccountSchema>

export const registerAccountResponseSchema = z.object({
    data: z.object({
        account_number: z.string(),
        broker_acron: z.string(),
        broker_name: z.string(),
        creation_date: z.string(),
        email: z.string().email(),
        id: z.string(),
        support_email: z.string().email(),
        user_name: z.string(),
    }),
    errors: z.array(z.unknown()),
    message: z.string(),
    status_code: z.number(),
})

export type RegisterAccountResponse = z.infer<typeof registerAccountResponseSchema>

export interface RegisterAccountTransformed {
    accountId: string
    accountNumber: string
    brokerAcron: string
    brokerName: string
    creationDate: string
    email: string
    supportEmail: string
    userName: string
}

export const transformRegisterAccountData = (
    data: RegisterAccountResponse["data"]
): RegisterAccountTransformed => ({
    accountId: data.id,
    accountNumber: data.account_number,
    brokerAcron: data.broker_acron,
    brokerName: data.broker_name,
    creationDate: data.creation_date,
    email: data.email,
    supportEmail: data.support_email,
    userName: data.user_name,
})
