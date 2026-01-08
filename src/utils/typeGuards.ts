import { USER_TYPES } from "./constants"
import type { AuthenticatedUser, ClientUser, BackofficeUser, BrokerAccountUser, RepresentativeUser } from "@/api/types/auth"

export const isCustomerUser = (user: AuthenticatedUser | null | undefined): user is ClientUser => {
    return user?.user_type === USER_TYPES.CLIENT
}

export const isAdminUser = (user: AuthenticatedUser | null | undefined): user is BackofficeUser => {
    return user?.user_type === USER_TYPES.ADMIN
}

export const isBrokerUser = (user: AuthenticatedUser | null | undefined): user is BrokerAccountUser => {
    return user?.user_type === USER_TYPES.BROKER
}

export const isAgentUser = (user: AuthenticatedUser | null | undefined): user is RepresentativeUser => {
    return user?.user_type === USER_TYPES.AGENT
}
