import api from "@/api"
import type { LoginPayload, LoginResponse } from "@/api/types/auth"
import { authenticatedUserSchema } from "@/shared/userSchemas"

export const login = async (payload: LoginPayload) => {
    const { data } = await api.post<LoginResponse>("/auth/login1", payload)
    return data
}

export const getAuthenticatedUser = async () => {
    const { data } = await api.get("/sesion/check")
    const parsedUser = authenticatedUserSchema.safeParse(data?.data)
    return parsedUser.success ? parsedUser.data : null
}