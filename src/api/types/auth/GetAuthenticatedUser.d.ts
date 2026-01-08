import { USER_TYPES } from "@/utils/constants";

export type AuthenticatedUserType = "backoffice" | "client" | "broker_account" | "representative";

interface BaseUser {
    _id: string;
    email: string;
    user_type: AuthenticatedUserType;
}

export interface BackofficeUser extends BaseUser {
    user_type: USER_TYPES.ADMIN;
    // Agregar campos específicos de backoffice aquí
}

export interface ClientUser extends BaseUser {
    user_type: USER_TYPES.CLIENT;
    profile_details: string;
    identity_verification: string;
    // Agregar campos específicos de client aquí
}

export interface BrokerAccountUser extends BaseUser {
    user_type: USER_TYPES.BROKER;
    // Agregar campos específicos de broker_account aquí
}

export interface RepresentativeUser extends BaseUser {
    user_type: USER_TYPES.AGENT;
    // Agregar campos específicos de representative aquí
}

export type AuthenticatedUser =
    | BackofficeUser
    | ClientUser
    | BrokerAccountUser
    | RepresentativeUser;