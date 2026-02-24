import { useListIdentityValidations } from "./useListIdentityValidations"
import { useReviewModalStore } from "../store/useReviewModal.store"
import { useGetIdentityValidationById } from "./useGetIdentityValidationById"

export const useReviewID = () => {
    const { data: validations, isLoading, error } = useListIdentityValidations()
    const { isOpen, selectedId, openModal, closeModal } = useReviewModalStore()
    const {
        data: selectedValidation,
        isLoading: isLoadingDetails,
        error: detailsError,
    } = useGetIdentityValidationById(selectedId)

    const handleReviewClick = (id: string) => {
        openModal(id)
    }

    const handleCloseModal = () => {
        closeModal()
    }

    return {
        validations,
        isLoading,
        error,
        isModalOpen: isOpen,
        selectedValidationId: selectedId,
        selectedValidation,
        isLoadingDetails,
        detailsError,
        handleReviewClick,
        handleCloseModal,
    }
}
