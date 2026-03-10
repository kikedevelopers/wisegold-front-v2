import { Card, CardContent, Typography, Stack, Button, styled } from "@mui/material"
import { Eye } from "lucide-react"
import { DataTable } from "@/components/DataTable"
import type { DataTableColumn } from "@/components/DataTable"
import type { AccountApplicationTransformed } from "@/api/services/admin/schemas/listAccountApplicationsSchema"
import { useAccountApplicationsLogic } from "./hooks/useAccountApplicationsLogic"
import { ReviewAccountDrawer } from "./components/ReviewAccountDrawer"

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

const AccountApplications = () => {
    const {
        applications,
        isLoading,
        error,
        isModalOpen,
        selectedApplicationId,
        formatDate,
        formatAccountType,
        handleReviewClick,
        handleCloseModal,
    } = useAccountApplicationsLogic()

    const columns: DataTableColumn<AccountApplicationTransformed>[] = [
        {
            key: "clientName",
            label: "Client",
            render: (row) => row.clientName,
        },
        {
            key: "brokerName",
            label: "Broker",
            render: (row) => row.brokerName,
        },
        {
            key: "accountType",
            label: "Type Account",
            render: (row) => formatAccountType(row.accountType),
        },
        {
            key: "createdAt",
            label: "Date",
            render: (row) => formatDate(row.createdAt),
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
                    onClick={() => handleReviewClick(row.accountId)}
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
                        Account Applications Request
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Detailed report showing the composition of your metal and cash holdings,
                        with updated valuation and balance sheet.
                    </Typography>
                </Stack>

                <DataTable
                    columns={columns}
                    data={applications}
                    isLoading={isLoading}
                    error={error}
                    emptyMessage="No pending account applications found."
                    getRowKey={(row) => row.accountId}
                    minWidth={700}
                />
            </CardContent>

            <ReviewAccountDrawer
                open={isModalOpen}
                onClose={handleCloseModal}
                accountId={selectedApplicationId}
            />
        </CardWrapper>
    )
}

export default AccountApplications
