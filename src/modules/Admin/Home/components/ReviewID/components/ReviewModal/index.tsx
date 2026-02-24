import { DialogContent, Stack, Button, Skeleton } from "@mui/material"
import { X, Check, FileX, XCircle } from "lucide-react"
import type { IdentityValidationByIdTransformed } from "@/api/services/admin/schemas/identityValidationByIdSchema"
import { useReviewModalActions } from "./hooks/useReviewModalActions"
import { StyledDialog, StyledDialogTitle, CloseButton } from "./components/DialogWrapper"
import { HeaderCard, HeaderColumn } from "./components/HeaderCard"
import { HeaderLabel, HeaderValue, InfoLabel, InfoValue } from "./components/Typography"
import { InfoSection, InfoRow } from "./components/InfoSection"
import {
    ActionsContainer,
    ApproveButton,
    DeclineButton,
    RejectButton,
} from "./components/ActionButtons"
import { ErrorContainer, ErrorText } from "./components/ErrorState"

interface ReviewModalProps {
    open: boolean
    onClose: () => void
    data: IdentityValidationByIdTransformed | null
    isLoading: boolean
    error: Error | null
    requestId: string | null
}

export const ReviewModal = ({
    open,
    onClose,
    data,
    isLoading,
    error,
    requestId,
}: ReviewModalProps) => {
    const { handleApprove, handleDecline, handleReject, isSubmitting } = useReviewModalActions({
        requestId,
        onClose,
    })

    return (
        <StyledDialog open={open} onClose={onClose} maxWidth="md" fullWidth>
            <StyledDialogTitle>
                User Information
                <CloseButton onClick={onClose} aria-label="close">
                    <X size={20} />
                </CloseButton>
            </StyledDialogTitle>
            <DialogContent sx={{ padding: "16px 24px 28px" }}>
                {isLoading ? (
                    <Stack spacing={2}>
                        <Skeleton variant="rectangular" height={80} sx={{ borderRadius: 2 }} />
                        <Skeleton variant="rectangular" height={240} sx={{ borderRadius: 2 }} />
                        <Skeleton variant="rectangular" height={48} sx={{ borderRadius: 2 }} />
                    </Stack>
                ) : error ? (
                    <ErrorContainer>
                        <XCircle size={48} color="#dc2626" />
                        <ErrorText>
                            Error loading identity validation details.
                            <br />
                            Please try again later.
                        </ErrorText>
                        <Button variant="outlined" onClick={onClose} sx={{ mt: 1 }}>
                            Close
                        </Button>
                    </ErrorContainer>
                ) : data ? (
                    <>
                        <HeaderCard>
                            <HeaderColumn>
                                <HeaderLabel>Account Owner</HeaderLabel>
                                <HeaderValue>{data.accountOwner}</HeaderValue>
                            </HeaderColumn>
                            <HeaderColumn>
                                <HeaderLabel>Type of Account</HeaderLabel>
                                <HeaderValue>{data.accountType}</HeaderValue>
                            </HeaderColumn>
                            <HeaderColumn>
                                <HeaderLabel>Account Number</HeaderLabel>
                                <HeaderValue>{data.accountNumber}</HeaderValue>
                            </HeaderColumn>
                        </HeaderCard>

                        <InfoSection>
                            <InfoRow>
                                <InfoLabel>Date of Birth</InfoLabel>
                                <InfoValue>{data.dateOfBirth}</InfoValue>
                            </InfoRow>
                            <InfoRow>
                                <InfoLabel>SIN/SSN/ITIN/TAXID/CC</InfoLabel>
                                <InfoValue>{data.documentIdNumber}</InfoValue>
                            </InfoRow>
                            <InfoRow>
                                <InfoLabel>Secondary ID Type</InfoLabel>
                                <InfoValue>{data.documentType}</InfoValue>
                            </InfoRow>
                            <InfoRow>
                                <InfoLabel>Secondary ID Number</InfoLabel>
                                <InfoValue>{data.documentIdNumber}</InfoValue>
                            </InfoRow>
                            <InfoRow>
                                <InfoLabel>Secondary ID Expiration</InfoLabel>
                                <InfoValue>{data.documentExpiration}</InfoValue>
                            </InfoRow>
                        </InfoSection>

                        <ActionsContainer>
                            <ApproveButton
                                variant="outlined"
                                onClick={handleApprove}
                                startIcon={<Check size={18} />}
                                disabled={isSubmitting}
                            >
                                Approve Documents
                            </ApproveButton>
                            <DeclineButton
                                variant="outlined"
                                onClick={handleDecline}
                                startIcon={<FileX size={18} />}
                                disabled={isSubmitting}
                            >
                                Decline Documents
                            </DeclineButton>
                            <RejectButton
                                variant="outlined"
                                onClick={handleReject}
                                startIcon={<XCircle size={18} />}
                                disabled={isSubmitting}
                            >
                                Reject Documents
                            </RejectButton>
                        </ActionsContainer>
                    </>
                ) : null}
            </DialogContent>
        </StyledDialog>
    )
}

export default ReviewModal
