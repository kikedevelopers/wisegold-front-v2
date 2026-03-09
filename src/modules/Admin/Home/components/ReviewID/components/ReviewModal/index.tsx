import { Stack, Button, Skeleton } from "@mui/material"
import { X, Check, FileX, XCircle } from "lucide-react"
import type { IdentityValidationByIdTransformed } from "@/api/services/admin/schemas/identityValidationByIdSchema"
import { useReviewModalActions } from "./hooks/useReviewModalActions"
import {
    StyledDrawer,
    DrawerHeader,
    DrawerTitle,
    CloseButton,
    DrawerContent,
    ActionsWrapper,
} from "./components/DrawerWrapper"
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
import {
    DocumentSection,
    DocumentSectionTitle,
    DocumentImagesContainer,
    DocumentImageCard,
    DocumentImageLabel,
    DocumentImage,
    DocumentImagePlaceholder,
} from "./components/DocumentImages"

interface ReviewDrawerProps {
    open: boolean
    onClose: () => void
    data: IdentityValidationByIdTransformed | null
    isLoading: boolean
    error: Error | null
    requestId: string | null
}

export const ReviewDrawer = ({
    open,
    onClose,
    data,
    isLoading,
    error,
    requestId,
}: ReviewDrawerProps) => {
    const { handleApprove, handleDecline, handleReject, isSubmitting } = useReviewModalActions({
        requestId,
        onClose,
    })

    return (
        <StyledDrawer
            anchor="right"
            open={open}
            onClose={onClose}
        >
            <DrawerHeader>
                <DrawerTitle>User Information</DrawerTitle>
                <CloseButton onClick={onClose} aria-label="close">
                    <X size={20} />
                </CloseButton>
            </DrawerHeader>
            <DrawerContent>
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

                        {(data.obverseImage || data.reverseImage) && (
                            <DocumentSection>
                                <DocumentSectionTitle>ID Documents</DocumentSectionTitle>
                                <DocumentImagesContainer>
                                    <DocumentImageCard>
                                        <DocumentImageLabel>Front ID</DocumentImageLabel>
                                        {data.obverseImage ? (
                                            <DocumentImage
                                                src={`data:image/jpeg;base64,${data.obverseImage}`}
                                                alt="Front ID"
                                            />
                                        ) : (
                                            <DocumentImagePlaceholder>
                                                No front image
                                            </DocumentImagePlaceholder>
                                        )}
                                    </DocumentImageCard>
                                    <DocumentImageCard>
                                        <DocumentImageLabel>Back ID</DocumentImageLabel>
                                        {data.reverseImage ? (
                                            <DocumentImage
                                                src={`data:image/jpeg;base64,${data.reverseImage}`}
                                                alt="Back ID"
                                            />
                                        ) : (
                                            <DocumentImagePlaceholder>
                                                No back image
                                            </DocumentImagePlaceholder>
                                        )}
                                    </DocumentImageCard>
                                </DocumentImagesContainer>
                            </DocumentSection>
                        )}

                        <ActionsWrapper>
                            <ActionsContainer>
                                <ApproveButton
                                    variant="outlined"
                                    onClick={handleApprove}
                                    startIcon={<Check size={18} />}
                                    disabled={isSubmitting}
                                >
                                    Approve
                                </ApproveButton>
                                <DeclineButton
                                    variant="outlined"
                                    onClick={handleDecline}
                                    startIcon={<FileX size={18} />}
                                    disabled={isSubmitting}
                                >
                                    Decline
                                </DeclineButton>
                                <RejectButton
                                    variant="outlined"
                                    onClick={handleReject}
                                    startIcon={<XCircle size={18} />}
                                    disabled={isSubmitting}
                                >
                                    Reject
                                </RejectButton>
                            </ActionsContainer>
                        </ActionsWrapper>
                    </>
                ) : null}
            </DrawerContent>
        </StyledDrawer>
    )
}

export default ReviewDrawer
