import api from "@/api"
import type { LoginPayload, LoginResponse } from "@/api/types/auth"

export const login = async (payload: LoginPayload) => {
    const { data } = await api.post<LoginResponse>("/auth/login1", payload)
    return data
}
