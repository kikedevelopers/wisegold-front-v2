import { z } from "zod"
import { USER_TYPES } from "@/utils/constants"

const baseUserApiSchema = z.object({
    user_id: z.string(),
    email: z.email(),
    user_type: z.enum([
        USER_TYPES.ADMIN,
        USER_TYPES.CLIENT,
        USER_TYPES.BROKER,
        USER_TYPES.AGENT
    ] as [string, ...string[]])
})

export const backofficeUserSchema = baseUserApiSchema
    .extend({
        user_type: z.literal(USER_TYPES.ADMIN)
    })
    .transform((data) => ({
        _id: data.user_id,
        email: data.email,
        user_type: data.user_type
    }))

export const clientUserSchema = baseUserApiSchema
    .extend({
        user_type: z.literal(USER_TYPES.CLIENT),
        identity_process: z.enum(["pending", "admin_review_pending", "admin_rejected", "admin_declined"]),
        is_registered: z.boolean()
    })
    .transform((data) => {

        const identity_process_status = {
            pending: "PENDING",
            admin_review_pending: "ADMIN_REVIEW",
            admin_rejected: "ADMIN_REJECTED",
            admin_declined: "ADMIN_DECLINED",
            admin_active: "COMPLETED"
        }

        return {
            _id: data.user_id,
            email: data.email,
            user_type: data.user_type,
            profile_details: data.is_registered ? "COMPLETED" : "PENDING",
            identity_verification: identity_process_status[data.identity_process] ?? "PENDING"
        }
    })

export const brokerAccountUserSchema = baseUserApiSchema
    .extend({
        user_type: z.literal(USER_TYPES.BROKER)
    })
    .transform((data) => ({
        _id: data.user_id,
        email: data.email,
        user_type: data.user_type
    }))

export const representativeUserSchema = baseUserApiSchema
    .extend({
        user_type: z.literal(USER_TYPES.AGENT)
    })
    .transform((data) => ({
        _id: data.user_id,
        email: data.email,
        user_type: data.user_type
    }))

export const authenticatedUserSchema = z.discriminatedUnion("user_type", [
    baseUserApiSchema.extend({ user_type: z.literal(USER_TYPES.ADMIN) }),
    baseUserApiSchema.extend({ user_type: z.literal(USER_TYPES.CLIENT) }),
    baseUserApiSchema.extend({ user_type: z.literal(USER_TYPES.BROKER) }),
    baseUserApiSchema.extend({ user_type: z.literal(USER_TYPES.AGENT) }),
]).transform((data) => ({
    _id: data.user_id,
    email: data.email,
    user_type: data.user_type
}))

export type BackofficeUserParsed = z.infer<typeof backofficeUserSchema>
export type ClientUserParsed = z.infer<typeof clientUserSchema>
export type BrokerAccountUserParsed = z.infer<typeof brokerAccountUserSchema>
export type RepresentativeUserParsed = z.infer<typeof representativeUserSchema>
export type AuthenticatedUserParsed = z.infer<typeof authenticatedUserSchema>
