import api from "@/api"
import type { AccountStatusResponse } from "@/api/types/account"

export const getGeneralStatus = async () => {
    const { data } = await api.get<AccountStatusResponse>("/account/get_general_status")
    return data
}
