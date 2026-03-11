import { Box, Button, IconButton, Skeleton, Stack, styled, Typography } from "@mui/material"
import { X, Check, FileX, XCircle, MoreVertical } from "lucide-react"
import dayjs from "dayjs"
import { useAccountStatus } from "../../hooks/useAccountStatus"
import { useDownloadMenu } from "./hooks/useDownloadMenu"
import { useDownloadActions } from "./hooks/useDownloadActions"
import { DownloadMenu } from "./components/DownloadMenu"
import {
    StyledDrawer,
    DrawerHeader,
    DrawerTitle,
    CloseButton,
    DrawerContent,
    ActionsWrapper,
} from "./components/DrawerWrapper"

interface ReviewAccountDrawerProps {
    open: boolean
    onClose: () => void
    accountId: string | null
}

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
    gap: "4px",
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

const StatusSection = styled(Box)(({ theme }) => ({
    display: "flex",
    padding: theme.spacing(2, 3),
    marginBottom: theme.spacing(3),
    gap: theme.spacing(6),
}))

const StatusColumn = styled(Box)({
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: "4px",
})

const StatusLabel = styled(Typography)(({ theme }) => ({
    fontSize: "0.75rem",
    color: theme.palette.text.secondary,
    fontWeight: 400,
}))

const StatusValue = styled(Typography, {
    shouldForwardProp: (prop) => prop !== "status",
})<{ status: "OK" | "PENDING" }>(({ status }) => ({
    fontSize: "0.875rem",
    fontWeight: 600,
    color: status === "OK" ? "#16a34a" : "#ea580c",
}))

const ActionsContainer = styled(Box)(({ theme }) => ({
    display: "flex",
    gap: theme.spacing(1.5),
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

export const ReviewAccountDrawer = ({ open, onClose, accountId }: ReviewAccountDrawerProps) => {
    const { data: accountData, isLoading, error } = useAccountStatus(accountId)
    const { anchorEl, isOpen, handleOpen, handleClose } = useDownloadMenu()
    const {
        handleDownloadAcknowledgment,
        handleDownloadCustomerApplication,
        handleDownloadCustomerProfile,
        handleDownloadIDs,
        handleReview,
        getIsDisabled,
    } = useDownloadActions({ accountId, accountData })

    const formatAccountType = (type: string) => {
        return type.charAt(0).toUpperCase() + type.slice(1).replace("_", " ")
    }

    return (
        <StyledDrawer anchor="right" open={open} onClose={onClose}>
            <DrawerHeader>
                <DrawerTitle>Account Applications Request</DrawerTitle>
                <Box display="flex" alignItems="center" gap={1}>
                    <IconButton
                        onClick={handleOpen}
                        aria-label="download options"
                        size="small"
                        sx={{
                            color: "text.secondary",
                            padding: 0.5,
                            backgroundColor: "#f8f6fc",
                            borderRadius: 1,
                            "&:hover": {
                                backgroundColor: "#f0ebf7",
                            },
                        }}
                    >
                        <MoreVertical size={20} />
                    </IconButton>
                    <DownloadMenu
                        anchorEl={anchorEl}
                        open={isOpen}
                        onClose={handleClose}
                        onDownloadCustomerApplication={handleDownloadCustomerApplication}
                        onDownloadCustomerProfile={handleDownloadCustomerProfile}
                        onDownloadAcknowledgment={handleDownloadAcknowledgment}
                        onDownloadIDs={handleDownloadIDs}
                        onReview={handleReview}
                        isDisabled={getIsDisabled}
                    />
                    <CloseButton onClick={onClose} aria-label="close">
                        <X size={20} />
                    </CloseButton>
                </Box>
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
                            Error loading account details.
                            <br />
                            Please try again later.
                        </ErrorText>
                        <Button variant="outlined" onClick={onClose} sx={{ mt: 1 }}>
                            Close
                        </Button>
                    </ErrorContainer>
                ) : accountData ? (
                    <>
                        <HeaderCard>
                            <HeaderColumn>
                                <HeaderLabel>Account Owner</HeaderLabel>
                                <HeaderValue>{accountData.owner.fullName}</HeaderValue>
                            </HeaderColumn>
                            <HeaderColumn>
                                <HeaderLabel>Type of Account</HeaderLabel>
                                <HeaderValue>{formatAccountType(accountData.accountType)}</HeaderValue>
                            </HeaderColumn>
                            <HeaderColumn>
                                <HeaderLabel>Account Number</HeaderLabel>
                                <HeaderValue>{accountData.accountNumber}</HeaderValue>
                            </HeaderColumn>
                        </HeaderCard>

                        <InfoSection>
                            <InfoRow>
                                <InfoLabel>Date of Birth</InfoLabel>
                                <InfoValue>{dayjs(accountData.owner.dateOfBirth).format("YYYY-MM-DD")}</InfoValue>
                            </InfoRow>
                            <InfoRow>
                                <InfoLabel>Email</InfoLabel>
                                <InfoValue>{accountData.owner.email}</InfoValue>
                            </InfoRow>
                            <InfoRow>
                                <InfoLabel>Document Type</InfoLabel>
                                <InfoValue>—</InfoValue>
                            </InfoRow>
                            <InfoRow>
                                <InfoLabel>Secondary ID Number</InfoLabel>
                                <InfoValue>—</InfoValue>
                            </InfoRow>
                            <InfoRow>
                                <InfoLabel>Secondary ID Expiration</InfoLabel>
                                <InfoValue>—</InfoValue>
                            </InfoRow>
                            <InfoRow>
                                <InfoLabel>Date of application</InfoLabel>
                                <InfoValue>{dayjs(accountData.createdAt).format("YYYY-MM-DD")}</InfoValue>
                            </InfoRow>
                        </InfoSection>

                        <StatusSection>
                            <StatusColumn>
                                <StatusLabel>Signed Acknowledgment</StatusLabel>
                                <StatusValue status={accountData.signedAcknowledgment}>
                                    {accountData.signedAcknowledgment}
                                </StatusValue>
                            </StatusColumn>
                            <StatusColumn>
                                <StatusLabel>Signed Customer Account Applications</StatusLabel>
                                <StatusValue status={accountData.signedCustomerApplication}>
                                    {accountData.signedCustomerApplication}
                                </StatusValue>
                            </StatusColumn>
                        </StatusSection>

                        <ActionsWrapper>
                            <ActionsContainer>
                                <ApproveButton variant="outlined" startIcon={<Check size={18} />}>
                                    Approve
                                </ApproveButton>
                                <DeclineButton variant="outlined" startIcon={<FileX size={18} />}>
                                    Decline
                                </DeclineButton>
                                <RejectButton variant="outlined" startIcon={<XCircle size={18} />}>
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

export default ReviewAccountDrawer
