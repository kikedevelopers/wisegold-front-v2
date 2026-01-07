import queryClient from "@/api/queryClient"
import { getBrokerCodeBySubDomain } from "@/api/services/global"

export const loaderGetBrokerCodeBySubDomain = async () => {
    return await queryClient.ensureQueryData({
        queryKey: ["broker-code-by-subdomain"],
        queryFn: () => getBrokerCodeBySubDomain(),
    })
}