import { passwordSchema } from "@/shared/schemas"
import { z } from "zod"

export const createSignInSchema = () => z.object({
    email: z.email("Invalid email format"),
    password: passwordSchema
})

export type SignInSchemaType = z.infer<ReturnType<typeof createSignInSchema>>

export const transformSignInData = (data: SignInSchemaType) => {
    return {
        email: data.email,
        password: data.password,
    }
}
