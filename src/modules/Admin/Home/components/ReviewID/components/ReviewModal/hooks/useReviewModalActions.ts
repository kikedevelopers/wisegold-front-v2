import { useSubmitIdentityValidation } from "./useSubmitIdentityValidation"

interface UseReviewModalActionsProps {
    requestId: string | null
    onClose: () => void
}

export const useReviewModalActions = ({
    requestId,
    onClose,
}: UseReviewModalActionsProps) => {
    const { mutate, isPending } = useSubmitIdentityValidation()

    const handleApprove = () => {
        if (!requestId) return

        mutate(
            {
                request_id: requestId,
                status: "active",
                comment: "",
                re_open: false,
            },
            {
                onSuccess: () => {
                    onClose()
                },
            }
        )
    }

    const handleDecline = () => {
        if (!requestId) return

        mutate(
            {
                request_id: requestId,
                status: "declined",
                comment: "",
                re_open: false,
            },
            {
                onSuccess: () => {
                    onClose()
                },
            }
        )
    }

    const handleReject = () => {
        if (!requestId) return

        mutate(
            {
                request_id: requestId,
                status: "rejected",
                comment: "",
                re_open: false,
            },
            {
                onSuccess: () => {
                    onClose()
                },
            }
        )
    }

    return {
        handleApprove,
        handleDecline,
        handleReject,
        isSubmitting: isPending,
    }
}
