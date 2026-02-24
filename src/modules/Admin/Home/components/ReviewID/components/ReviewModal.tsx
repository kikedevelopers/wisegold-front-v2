import {
    Dialog,
    DialogContent,
    DialogTitle,
    Typography,
    Box,
    Stack,
    Button,
    styled,
    IconButton,
    Skeleton,
} from "@mui/material"
import { X, Check, FileX, XCircle } from "lucide-react"
import type { IdentityValidationByIdTransformed } from "@/api/services/admin/schemas/identityValidationByIdSchema"

interface ReviewModalProps {
    open: boolean
    onClose: () => void
    data: IdentityValidationByIdTransformed | null
    isLoading: boolean
    error: Error | null
}

const StyledDialog = styled(Dialog)(({ theme }) => ({
    "& .MuiDialog-paper": {
        borderRadius: theme.spacing(3),
        maxWidth: 680,
        width: "100%",
    },
}))

const StyledDialogTitle = styled(DialogTitle)(({ theme }) => ({
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: theme.spacing(2.5, 3),
    paddingBottom: theme.spacing(1.5),
    fontSize: "1.125rem",
    fontWeight: 600,
    color: theme.palette.text.primary,
}))

const CloseButton = styled(IconButton)(({ theme }) => ({
    color: theme.palette.text.secondary,
    padding: theme.spacing(0.5),
    "&:hover": {
        backgroundColor: theme.palette.action.hover,
    },
}))

const HeaderCard = styled(Box)(({ theme }) => ({
    display: "flex",
    backgroundColor: "#f8f6fc",
    borderRadius: theme.spacing(2),
    border: `1px solid ${theme.palette.divider}`,
    padding: theme.spacing(2.5, 3),
    marginBottom: theme.spacing(2.5),
}))

const HeaderColumn = styled(Box)({
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: "2px",
})

const HeaderLabel = styled(Typography)(({ theme }) => ({
    fontSize: "0.75rem",
    color: theme.palette.text.secondary,
    textTransform: "none",
    fontWeight: 400,
}))

const HeaderValue = styled(Typography)(({ theme }) => ({
    fontSize: "0.9375rem",
    fontWeight: 600,
    color: theme.palette.text.primary,
}))

const InfoSection = styled(Box)(({ theme }) => ({
    border: `1px solid ${theme.palette.divider}`,
    borderRadius: theme.spacing(2),
    overflow: "hidden",
    marginBottom: theme.spacing(3),
}))

const InfoRow = styled(Box)(({ theme }) => ({
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: theme.spacing(1.75, 3),
    borderBottom: `1px solid ${theme.palette.divider}`,
    "&:last-child": {
        borderBottom: "none",
    },
}))

const InfoLabel = styled(Typography)(({ theme }) => ({
    fontSize: "0.875rem",
    color: theme.palette.text.secondary,
    fontWeight: 400,
}))

const InfoValue = styled(Typography)(({ theme }) => ({
    fontSize: "0.875rem",
    fontWeight: 500,
    color: theme.palette.text.primary,
}))

const ActionsContainer = styled(Box)(({ theme }) => ({
    display: "flex",
    gap: theme.spacing(1.5),
    paddingTop: theme.spacing(1),
}))

const ApproveButton = styled(Button)(({ theme }) => ({
    flex: 1,
    borderRadius: theme.spacing(1.5),
    textTransform: "none",
    fontWeight: 500,
    fontSize: "0.875rem",
    padding: theme.spacing(1.25, 2),
    backgroundColor: "#f0fdf4",
    color: "#16a34a",
    border: "1px solid #86efac",
    gap: theme.spacing(0.75),
    "&:hover": {
        backgroundColor: "#dcfce7",
        borderColor: "#4ade80",
    },
}))

const DeclineButton = styled(Button)(({ theme }) => ({
    flex: 1,
    borderRadius: theme.spacing(1.5),
    textTransform: "none",
    fontWeight: 500,
    fontSize: "0.875rem",
    padding: theme.spacing(1.25, 2),
    backgroundColor: "#fff7ed",
    color: "#ea580c",
    border: "1px solid #fdba74",
    gap: theme.spacing(0.75),
    "&:hover": {
        backgroundColor: "#ffedd5",
        borderColor: "#fb923c",
    },
}))

const RejectButton = styled(Button)(({ theme }) => ({
    flex: 1,
    borderRadius: theme.spacing(1.5),
    textTransform: "none",
    fontWeight: 500,
    fontSize: "0.875rem",
    padding: theme.spacing(1.25, 2),
    backgroundColor: "#fef2f2",
    color: "#dc2626",
    border: "1px solid #fca5a5",
    gap: theme.spacing(0.75),
    "&:hover": {
        backgroundColor: "#fee2e2",
        borderColor: "#f87171",
    },
}))

const ErrorContainer = styled(Box)(({ theme }) => ({
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: theme.spacing(6),
    gap: theme.spacing(2),
}))

const ErrorText = styled(Typography)(({ theme }) => ({
    color: theme.palette.error.main,
    textAlign: "center",
    fontSize: "0.9375rem",
}))

export const ReviewModal = ({
    open,
    onClose,
    data,
    isLoading,
    error,
}: ReviewModalProps) => {
    const handleApprove = () => {
        // TODO: Implementar lógica de aprobación
        console.log("Approve documents")
    }

    const handleDecline = () => {
        // TODO: Implementar lógica de declinación
        console.log("Decline documents")
    }

    const handleReject = () => {
        // TODO: Implementar lógica de rechazo
        console.log("Reject documents")
    }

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
                            >
                                Approve Documents
                            </ApproveButton>
                            <DeclineButton
                                variant="outlined"
                                onClick={handleDecline}
                                startIcon={<FileX size={18} />}
                            >
                                Decline Documents
                            </DeclineButton>
                            <RejectButton
                                variant="outlined"
                                onClick={handleReject}
                                startIcon={<XCircle size={18} />}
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
