import { Card, CardContent, Typography, Stack, Button, styled } from "@mui/material"
import { Eye } from "lucide-react"
import { DataTable } from "@/components/DataTable"
import type { DataTableColumn } from "@/components/DataTable"
import type { ApplicationAccountPending } from "@/api/types/broker/ListApplicationAccountPending"
import { useCustomerProfileLogic } from "./hooks/useCustomerProfileLogic"

const CardWrapper = styled(Card)(({ theme }) => ({
    borderRadius: theme.spacing(2),
    border: `1px solid ${theme.palette.divider}`,
    boxShadow: "none",
    overflow: "hidden",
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

const CustomerProfileRequest = () => {
    const {
        requests,
        isLoading,
        error,
        formatDate,
        formatAccountType,
        formatStatus,
        handleReviewClick,
    } = useCustomerProfileLogic()

    const columns: DataTableColumn<ApplicationAccountPending>[] = [
        {
            key: "accountType",
            label: "Account Type",
            render: (row) => formatAccountType(row.type),
        },
        {
            key: "status",
            label: "Status",
            render: (row) => formatStatus(row.status),
        },
        {
            key: "createdAt",
            label: "Date",
            render: (row) => formatDate(row.created_at),
        },
        {
            key: "actions",
            label: "",
            align: "right",
            render: (row) => (
                <ReviewButton
                    variant="outlined"
                    size="small"
                    endIcon={<Eye size={16} />}
                    onClick={() => handleReviewClick(row.account_id)}
                >
                    Review
                </ReviewButton>
            ),
        },
    ]

    return (
        <CardWrapper variant="outlined">
            <CardContent>
                <Stack spacing={1} mb={3}>
                    <Typography variant="h6" fontWeight={600}>
                        Customer Profile Request
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Detailed report showing the composition of your metal and cash holdings,
                        with updated valuation and balance sheet.
                    </Typography>
                </Stack>

                <DataTable
                    columns={columns}
                    data={requests}
                    isLoading={isLoading}
                    error={error}
                    emptyMessage="No pending customer profile requests found."
                    getRowKey={(row) => row.account_id}
                    minWidth={700}
                />
            </CardContent>
        </CardWrapper>
    )
}

export default CustomerProfileRequest
