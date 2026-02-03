import { z } from "zod"

export const createAcknowledgementSignatureSchema = () => z.object({
    signature: z
        .string()
        .trim()
        .min(1, "You must sign to continue."),
    ip_address: z
        .ipv4({ error: "Invalid IP address." })
        .trim()
})

export type AcknowledgementSignatureSchemaType = z.infer<ReturnType<typeof createAcknowledgementSignatureSchema>>
