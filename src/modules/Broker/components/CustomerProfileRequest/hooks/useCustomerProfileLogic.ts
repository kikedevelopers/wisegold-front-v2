import { useCallback, useMemo, useState } from "react"
import { useNavigate } from "react-router"
import dayjs from "dayjs"
import type { ApplicationAccountPending } from "@/api/types/broker/ListApplicationAccountPending"
import { useCustomerProfileRequests } from "./useCustomerProfileRequests"

export interface UseCustomerProfileLogicReturn {
    requests: ApplicationAccountPending[]
    isLoading: boolean
    error: Error | null
    isModalOpen: boolean
    selectedRequestId: string | null
    formatDate: (dateString: string) => string
    formatAccountType: (type: string) => string
    formatStatus: (status: string) => string
    handleReviewClick: (accountId: string) => void
    handleCloseModal: () => void
}

export const useCustomerProfileLogic = (): UseCustomerProfileLogicReturn => {
    const navigate = useNavigate()
    const { data: requests, isLoading, error } = useCustomerProfileRequests()
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [selectedRequestId, setSelectedRequestId] = useState<string | null>(null)

    const formatDate = useCallback((dateString: string) => {
        return dayjs(dateString).format("YYYY-MM-DD HH:mm:ss")
    }, [])

    const formatAccountType = useCallback((type: string) => {
        return type.charAt(0).toUpperCase() + type.slice(1)
    }, [])

    const formatStatus = useCallback((status: string) => {
        return status
            .split("_")
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" ")
    }, [])

    const handleReviewClick = useCallback((accountId: string) => {
        navigate(`/customers/${accountId}`)
    }, [navigate])

    const handleCloseModal = useCallback(() => {
        setIsModalOpen(false)
        setSelectedRequestId(null)
    }, [])

    return useMemo(
        () => ({
            requests: requests || [],
            isLoading,
            error,
            isModalOpen,
            selectedRequestId,
            formatDate,
            formatAccountType,
            formatStatus,
            handleReviewClick,
            handleCloseModal,
        }),
        [
            requests,
            isLoading,
            error,
            isModalOpen,
            selectedRequestId,
            formatDate,
            formatAccountType,
            formatStatus,
            handleReviewClick,
            handleCloseModal,
        ]
    )
}
