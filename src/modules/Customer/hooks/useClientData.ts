import { useQuery } from "@tanstack/react-query"
import { getClientData } from "@/api/services/customer"
import { clientDataResponseSchema } from "../schemas/clientData.schema"

export const useClientData = () => {
    return useQuery({
        queryKey: ["client-data"],
        queryFn: async () => {
            const response = await getClientData()
            const parsed = clientDataResponseSchema.safeParse(response.data)
            
            if (!parsed.success) {
                console.error("Client data parsing error:", parsed.error)
                return null
            }
            
            return parsed.data
        },
    })
}
