import { useEffect } from "react"
import { useParams, useSearchParams } from "react-router"
import { useGetClientDetails } from "./useGetClientDetails"
import { useGetTransactionDetails } from "./useGetTransactionDetails"

interface UseCustomerAccountDetailsReturn {
    customerId: string | undefined
    accountIdFromQuery: string | null
    clientDetails: ReturnType<typeof useGetClientDetails>["data"]
    transactionDetails: ReturnType<typeof useGetTransactionDetails>["data"]
    isLoadingClient: boolean
    isErrorClient: boolean
    isLoadingTransaction: boolean
    isErrorTransaction: boolean
    setAccountId: (accountId: string) => void
}

export const useCustomerAccountDetails = (): UseCustomerAccountDetailsReturn => {
    const { customer_id } = useParams<{ customer_id: string }>()
    const [searchParams, setSearchParams] = useSearchParams()

    const accountIdFromQuery = searchParams.get("account_id")

    const {
        data: clientDetails,
        isLoading: isLoadingClient,
        isError: isErrorClient,
    } = useGetClientDetails(customer_id!)

    const {
        data: transactionDetails,
        isLoading: isLoadingTransaction,
        isError: isErrorTransaction,
    } = useGetTransactionDetails(accountIdFromQuery)

    useEffect(() => {
        if (!isLoadingClient && clientDetails) {
            if (clientDetails.accounts.length === 0) {
                return
            }

            if (!accountIdFromQuery) {
                const firstAccountId = clientDetails.accounts[0].account_id
                setSearchParams({ account_id: firstAccountId })
            }
        }
    }, [clientDetails, isLoadingClient, accountIdFromQuery, setSearchParams])

    const setAccountId = (accountId: string) => {
        setSearchParams({ account_id: accountId })
    }

    return {
        customerId: customer_id,
        accountIdFromQuery,
        clientDetails,
        transactionDetails,
        isLoadingClient,
        isErrorClient,
        isLoadingTransaction,
        isErrorTransaction,
        setAccountId,
    }
}
