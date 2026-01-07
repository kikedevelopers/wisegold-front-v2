import { useMutation } from "@tanstack/react-query"
import { registerAsCustomer } from "@/api/services/customer"

export const useRegisterAsCustomerMutation = () => {
    return useMutation({
        mutationFn: registerAsCustomer,
    })
}