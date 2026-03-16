import { z } from "zod"

export const createAcknowledgementSignatureSchema = () => z.object({
    signature: z
        .string()
        .trim()
        .min(1, "You must sign to continue."),
    ip_address: z.union([
        z.ipv4({ message: "Invalid IP address." }),
        z.ipv6({ message: "Invalid IP address." }),
    ])
})

export type AcknowledgementSignatureSchemaType = z.infer<ReturnType<typeof createAcknowledgementSignatureSchema>>
