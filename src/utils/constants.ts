import type { AuthenticatedUserType } from "@/api/types/auth";

export const DRAWER_WIDTH = 240;

export const API_URL = import.meta.env.VITE_API_URL;
export const API_PREFIX = import.meta.env.VITE_API_PREFIX;
export const API_BASE_URL = `${API_URL}${API_PREFIX}`;

export const USER_TYPES: Record<string, AuthenticatedUserType> = {
    ADMIN: "backoffice",
    CLIENT: "client",
    BROKER: "broker_account",
    AGENT: "representative"
};

export const EMPLOYMENT_STATUS_WITH_COMPANY = ["employed", "self-employed"]