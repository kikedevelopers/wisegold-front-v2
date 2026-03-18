import { useQuery } from "@tanstack/react-query"

export interface IpInfo {
    ip: string
    country: string
}

interface IpApiResponse {
    ipAddress: string
    countryName: string
}

const fetchIpInfo = async (): Promise<IpInfo> => {
    const response = await fetch("https://free.freeipapi.com/api/json")
    if (!response.ok) {
        throw new Error("Failed to fetch IP information")
    }
    const data: IpApiResponse = await response.json()
    return {
        ip: data.ipAddress,
        country: data.countryName,
    }
}

export const useIpInfo = () => {
    const query = useQuery({
        queryKey: ["ipInfo"],
        queryFn: fetchIpInfo,
        staleTime: Infinity,
        gcTime: Infinity,
        retry: 1,
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        refetchOnReconnect: false,
    })

    return {
        ipInfo: query.data,
        isLoading: query.isLoading,
        isError: query.isError,
        error: query.error,
    }
}
