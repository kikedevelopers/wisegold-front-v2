import {
    Card,
    CardContent,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Typography,
    Stack,
    Button,
    styled,
    Skeleton,
    Box,
} from "@mui/material"
import { Eye } from "lucide-react"
import { useReviewID } from "./hooks"
import dayjs from "dayjs"
import { ReviewDrawer } from "./components/ReviewModal/index"

const CardWrapper = styled(Card)(({ theme }) => ({
    borderRadius: theme.spacing(2),
    border: `1px solid ${theme.palette.divider}`,
    boxShadow: "none",
    overflow: "hidden",
}))

const TableWrapper = styled(TableContainer)(({ theme }) => ({
    border: "none",
    overflow: "hidden",
    "& .MuiTableHead-root": {
        backgroundColor: "transparent",
        "& .MuiTableCell-root": {
            fontWeight: 500,
            fontSize: "0.875rem",
            color: theme.palette.text.primary,
            borderBottom: `1px solid ${theme.palette.divider}`,
            padding: theme.spacing(2),
        },
    },
    "& .MuiTableBody-root": {
        "& .MuiTableRow-root": {
            "&:hover": {
                backgroundColor: theme.palette.action.hover,
            },
            "& .MuiTableCell-root": {
                borderBottom: `1px solid ${theme.palette.divider}`,
                padding: theme.spacing(2),
                fontSize: "0.875rem",
            },
            "&:last-child .MuiTableCell-root": {
                borderBottom: "none",
            },
        },
    },
}))

const AccountTypeLabel = styled(Typography)(({ theme }) => ({
    fontSize: "0.7rem",
    color: theme.palette.text.secondary,
    textTransform: "capitalize",
    lineHeight: 1.2,
}))

const AccountNumber = styled(Typography)(({ theme }) => ({
    fontWeight: 600,
    fontSize: "0.9375rem",
    color: theme.palette.text.primary,
    lineHeight: 1.3,
}))

const ReviewButton = styled(Button)(({ theme }) => ({
    borderRadius: 24,
    textTransform: "none",
    fontWeight: 500,
    fontSize: "0.875rem",
    padding: theme.spacing(0.5, 2.5),
    borderColor: theme.palette.grey[300],
    color: theme.palette.text.primary,
    backgroundColor: theme.palette.grey[50],
    gap: theme.spacing(0.75),
    "&:hover": {
        backgroundColor: theme.palette.grey[100],
        borderColor: theme.palette.grey[400],
    },
}))

const ReviewID = () => {
    const {
        validations,
        isLoading,
        error,
        isModalOpen,
        selectedValidationId,
        selectedValidation,
        isLoadingDetails,
        detailsError,
        handleReviewClick,
        handleCloseModal,
    } = useReviewID()

    const formatDate = (dateString: string) => {
        return dayjs(dateString).format("YYYY-MM-DD HH:mm:ss")
    }

    const formatDocumentType = (type: string) => {
        return type
            .split("_")
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" ")
    }

    if (isLoading) {
        return (
            <CardWrapper variant="outlined">
                <CardContent>
                    <Stack spacing={1} mb={3}>
                        <Skeleton variant="text" width={200} height={32} />
                        <Skeleton variant="text" width={400} height={20} />
                    </Stack>
                    <Skeleton variant="rectangular" height={300} />
                </CardContent>
            </CardWrapper>
        )
    }

    if (error) {
        return (
            <CardWrapper variant="outlined">
                <CardContent>
                    <Typography color="error">
                        Error loading identity validations. Please try again.
                    </Typography>
                </CardContent>
            </CardWrapper>
        )
    }

    return (
        <CardWrapper variant="outlined">
            <CardContent>
                <Stack spacing={1} mb={3}>
                    <Typography variant="h6" fontWeight={600}>
                        Review of ID Documents
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Detailed report showing the composition of your metal and cash holdings, with updated valuation and balance sheet.
                    </Typography>
                </Stack>

                <TableWrapper>
                    <Table sx={{ minWidth: 700 }} aria-label="review id table">
                        <TableHead>
                            <TableRow>
                                <TableCell>Account Type</TableCell>
                                <TableCell>Client</TableCell>
                                <TableCell>Type ID</TableCell>
                                <TableCell>Date</TableCell>
                                <TableCell align="right" />
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {validations?.map((item) => (
                                <TableRow key={item.id}>
                                    <TableCell>
                                        <Stack spacing={0} alignItems="flex-start">
                                            <AccountTypeLabel>Individual</AccountTypeLabel>
                                            <AccountNumber>{item.documentIdNumber}</AccountNumber>
                                        </Stack>
                                    </TableCell>
                                    <TableCell>{item.clientName}</TableCell>
                                    <TableCell>{formatDocumentType(item.documentType)}</TableCell>
                                    <TableCell>{formatDate(item.createdAt)}</TableCell>
                                    <TableCell align="right">
                                        <ReviewButton
                                            variant="outlined"
                                            size="small"
                                            endIcon={<Eye size={16} />}
                                            onClick={() => handleReviewClick(item.id)}
                                        >
                                            Review
                                        </ReviewButton>
                                    </TableCell>
                                </TableRow>
                            ))}
                            {validations?.length === 0 && (
                                <TableRow>
                                    <TableCell colSpan={5} align="center">
                                        <Box py={4}>
                                            <Typography color="text.secondary">
                                                No pending identity validations found.
                                            </Typography>
                                        </Box>
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </TableWrapper>

                <ReviewDrawer
                    open={isModalOpen}
                    onClose={handleCloseModal}
                    data={selectedValidation ?? null}
                    isLoading={isLoadingDetails}
                    error={detailsError}
                    requestId={selectedValidationId}
                />
            </CardContent>
        </CardWrapper>
    )
}

export default ReviewID
