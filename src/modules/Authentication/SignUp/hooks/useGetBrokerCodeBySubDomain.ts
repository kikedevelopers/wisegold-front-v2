import { useQuery } from "@tanstack/react-query";
import { getBrokerCodeBySubDomain } from "@/api/services/global";

export const useGetBrokerCodeBySubDomain = () => {
    const { data } = useQuery({
        queryKey: ['brokerCodeBySubDomain'],
        queryFn: () => getBrokerCodeBySubDomain(),
    });

    return { ...data }
}