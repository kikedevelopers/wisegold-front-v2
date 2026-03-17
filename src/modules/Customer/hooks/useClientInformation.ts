import { useQuery } from "@tanstack/react-query"
import { getClientInformation } from "@/api/services/customer"
import { clientInformationResponseSchema, transformClientInformation } from "@/api/services/customer/schemas/clientInformationSchema"

export const useClientInformation = () => {
    return useQuery({
        queryKey: ["client-information"],
        queryFn: async () => {
            const response = await getClientInformation()
            const parsed = clientInformationResponseSchema.safeParse(response)
            
            if (!parsed.success) {
                console.error("Client information parsing error:", parsed.error)
                return null
            }
            
            return transformClientInformation(parsed.data.data)
        },
    })
}
