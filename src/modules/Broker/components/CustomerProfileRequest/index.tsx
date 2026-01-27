import { type FC } from "react"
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
    Button,
    Stack,
    CircularProgress,
    Box,
} from "@mui/material"
import { Eye } from "lucide-react"
import { useCustomerProfileRequests } from "./hooks/useCustomerProfileRequests"
import dayjs from "dayjs"

const CustomerProfileRequest: FC = () => {
    const { data: requests, isLoading } = useCustomerProfileRequests()

    const formatDate = (dateString: string) => {
        return dayjs(dateString).format("MMM DD, YYYY")
    }

    const formatAccountType = (type: string) => {
        return type.charAt(0).toUpperCase() + type.slice(1)
    }

    const formatStatus = (status: string) => {
        return status
            .split("_")
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" ")
    }

    return (
        <Card variant="outlined" >
            <CardContent>
                <Stack spacing={1} mb={3}>
                    <Typography variant="h6" fontWeight={600}>
                        Customer Profile Request
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Detailed report showing the composition of your metal and cash holdings, with updated valuation and balance sheet.
                    </Typography>
                </Stack>

                {isLoading ? (
                    <Box display="flex" justifyContent="center" py={4}>
                        <CircularProgress />
                    </Box>
                ) : (
                    <TableContainer>
                        <Table>
                            <TableHead>
                                <TableRow>
                                    <TableCell>Account Type</TableCell>
                                    <TableCell>Status</TableCell>
                                    <TableCell>Date</TableCell>
                                    <TableCell />
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {requests?.map((request) => (
                                    <TableRow key={request.account_id}>
                                        <TableCell>{formatAccountType(request.type)}</TableCell>
                                        <TableCell>{formatStatus(request.status)}</TableCell>
                                        <TableCell>{formatDate(request.created_at)}</TableCell>
                                        <TableCell align="right">
                                            <Button
                                                color="primary"
                                                variant="outlined"
                                                size="small"
                                                endIcon={<Eye size={16} />}
                                            >
                                                Review
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                                {(!requests || requests.length === 0) && (
                                    <TableRow>
                                        <TableCell colSpan={4} align="center">
                                            <Typography variant="body2" color="text.secondary" py={2}>
                                                No pending requests found
                                            </Typography>
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </TableContainer>
                )}
            </CardContent>
        </Card>
    )
}

export default CustomerProfileRequest
