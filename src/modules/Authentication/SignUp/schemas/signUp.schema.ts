import { passwordSchema } from "@/shared/schemas"
import { z } from "zod"

export const createSignUpSchema = () => z.object({
    email: z.email("Invalid email format"),
    password: passwordSchema,
    repeat_password: passwordSchema,
    broker_code: z.string().trim().min(3, "Broker code is required"),
})
    .superRefine((data, ctx) => {
        if (data.password !== data.repeat_password) {
            ctx.addIssue({
                code: "custom",
                message: "Passwords do not match",
                path: ["repeat_password"]
            })
        }
    })


type SignUpSchemaType = z.infer<ReturnType<typeof createSignUpSchema>>

export const transformSignUpData = (data: SignUpSchemaType) => {
    return {
        email: data.email,
        password: data.password,
        code_broker: data.broker_code,
    }
}