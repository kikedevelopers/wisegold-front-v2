import { useState, useCallback, useMemo } from "react"
import dayjs from "dayjs"
import type { AccountApplicationTransformed } from "@/api/services/admin/schemas/listAccountApplicationsSchema"
import { useAccountApplications } from "./useAccountApplications"

export interface UseAccountApplicationsLogicReturn {
    applications: AccountApplicationTransformed[]
    isLoading: boolean
    error: Error | null
    isModalOpen: boolean
    selectedApplicationId: string | null
    formatDate: (dateString: string) => string
    formatAccountType: (type: string) => string
    handleReviewClick: (accountId: string) => void
    handleCloseModal: () => void
}

export const useAccountApplicationsLogic = (): UseAccountApplicationsLogicReturn => {
    const { applications, isLoading, error } = useAccountApplications()
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [selectedApplicationId, setSelectedApplicationId] = useState<string | null>(null)

    const formatDate = useCallback((dateString: string) => {
        return dayjs(dateString).format("YYYY-MM-DD HH:mm:ss")
    }, [])

    const formatAccountType = useCallback((type: string) => {
        return type.charAt(0).toUpperCase() + type.slice(1)
    }, [])

    const handleReviewClick = useCallback((accountId: string) => {
        setSelectedApplicationId(accountId)
        setIsModalOpen(true)
    }, [])

    const handleCloseModal = useCallback(() => {
        setIsModalOpen(false)
        setSelectedApplicationId(null)
    }, [])

    return useMemo(
        () => ({
            applications,
            isLoading,
            error,
            isModalOpen,
            selectedApplicationId,
            formatDate,
            formatAccountType,
            handleReviewClick,
            handleCloseModal,
        }),
        [
            applications,
            isLoading,
            error,
            isModalOpen,
            selectedApplicationId,
            formatDate,
            formatAccountType,
            handleReviewClick,
            handleCloseModal,
        ]
    )
}
