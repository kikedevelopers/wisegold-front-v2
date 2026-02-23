import { useListIdentityValidations } from "./useListIdentityValidations"
import { useReviewModalStore } from "../store/useReviewModal.store"

export const useReviewID = () => {
    const { data: validations, isLoading, error } = useListIdentityValidations()
    const { isOpen, selectedId, openModal, closeModal } = useReviewModalStore()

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
        handleReviewClick,
        handleCloseModal,
    }
}
