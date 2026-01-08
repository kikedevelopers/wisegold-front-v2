import { useMutation } from "@tanstack/react-query"
import { login } from "@/api/services/auth"

export const useLoginMutation = () => {
    return useMutation({
        mutationFn: async (payload: Parameters<typeof login>[0]) => {
            try {
                return await login(payload)
            } catch (error) {
                const { message = "" } = (error || {}) as { message?: string }
                if (["user not found"].includes(message)) {
                    throw new Error("Incorrect email or password.")
                }
                throw new Error("Error al iniciar sesión")
            }
        },
    })
}
