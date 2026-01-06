import { z } from "zod"

// Validación: Al menos 1 letra mayúscula
export const hasUpperCase = z.string().refine(
    (value) => /[A-Z]/.test(value),
    { message: "Password must contain at least one uppercase letter" }
)

// Validación: Al menos 1 letra minúscula
export const hasLowerCase = z.string().refine(
    (value) => /[a-z]/.test(value),
    { message: "Password must contain at least one lowercase letter" }
)

// Validación: Al menos 1 número
export const hasNumber = z.string().refine(
    (value) => /[0-9]/.test(value),
    { message: "Password must contain at least one number" }
)

// Validación: Al menos un carácter especial
export const hasSpecialChar = z.string().refine(
    (value) => /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>?]/.test(value),
    { message: "Password must contain at least one special character" }
)

// Validación: Al menos 8 caracteres de longitud
export const hasMinLength = z.string().min(8, {
    message: "Password must be at least 8 characters long"
})

// Validación: No permitir espacios en blanco
export const noWhitespace = z.string().refine(
    (value) => !/\s/.test(value),
    { message: "Password must not contain whitespace" }
)

// Validación: No permitir ñ ni caracteres similares (caracteres no ASCII básicos)
export const noSpecialLetters = z.string().refine(
    (value) => /^[A-Za-z0-9!@#$%^&*()_+\-=[\]{};':"\\|,.<>?]*$/.test(value),
    { message: "Password must not contain special letters like ñ, á, é, etc." }
)

// Schema completo que combina todas las validaciones
export const passwordSchema = z.string()
    .min(8, "Password must be at least 8 characters long")
    .refine((value) => /[A-Z]/.test(value), {
        message: "Password must contain at least one uppercase letter"
    })
    .refine((value) => /[a-z]/.test(value), {
        message: "Password must contain at least one lowercase letter"
    })
    .refine((value) => /[0-9]/.test(value), {
        message: "Password must contain at least one number"
    })
    .refine((value) => /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>?]/.test(value), {
        message: "Password must contain at least one special character"
    })
    .refine((value) => !/\s/.test(value), {
        message: "Password must not contain whitespace"
    })
    .refine((value) => /^[A-Za-z0-9!@#$%^&*()_+\-=[\]{};':"\\|,.<>?]*$/.test(value), {
        message: "Password must not contain special letters like ñ, á, é, etc."
    })

// Tipo TypeScript inferido del schema
export type Password = z.infer<typeof passwordSchema>