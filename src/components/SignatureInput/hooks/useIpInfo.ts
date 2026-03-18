import { useQuery } from "@tanstack/react-query"

export interface IpInfo {
    ip: string
    country: string
}

interface IpApiResponse {
    ip: string
    country_name: string
}

const fetchIpInfo = async (): Promise<IpInfo> => {
    const response = await fetch("https://ipapi.co/json/")
    if (!response.ok) {
        throw new Error("Failed to fetch IP information")
    }
    const data: IpApiResponse = await response.json()
    return {
        ip: data.ip,
        country: data.country_name,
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
