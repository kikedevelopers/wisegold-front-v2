import queryClient from "@/api/queryClient"
import { getBrokerCodeBySubDomain } from "@/api/services/global"

export const loaderGetBrokerCodeBySubDomain = async () => {
    return await queryClient.ensureQueryData({
        queryKey: ["broker-code-by-subdomain"],
        queryFn: () => {
            const subdomain = window.location.hostname.split(".")[0]
            if (["adm", "wga"].includes(subdomain)) {
                return {}
            }
            const brokerCode = getBrokerCodeBySubDomain()
            return brokerCode
        },
    })
}