import { useMemo, useCallback } from "react"
import { Box, Button, ButtonGroup, CircularProgress, Container, styled } from "@mui/material"
import { type GridColDef } from "@mui/x-data-grid"
import { useNavigate } from "react-router"
import DataGrid from "@/components/DataGrid"
import { useGetAdminCustomers } from "./hooks/useGetAdminCustomers"
import type { AdminCustomer } from "@/api/types/admin/ListCustomers"
import { StyledStatusChip } from "@/components/styled/CustomerList.styled"

const StyledButtonGroup = styled(ButtonGroup)(({ theme }) => ({
    "& .MuiButton-root": {
        textTransform: "none",
        fontSize: "0.8125rem",
        fontWeight: 500,
        borderColor: theme.palette.grey[300],
        color: theme.palette.text.primary,
        padding: "4px 12px",
        minWidth: "70px",
        "&:hover": {
            backgroundColor: theme.palette.grey[50],
            borderColor: theme.palette.grey[400],
        },
    },
}))

const AdminCustomerList = () => {
    const { data: customers, isLoading } = useGetAdminCustomers()
    const navigate = useNavigate()

    const handleHoldingClick = useCallback((customerId: string) => {
        navigate(`/holdig/details/${customerId}`)
    }, [navigate])

    const handleProfileClick = useCallback((customerId: string) => {
        console.log("Profile clicked for customer:", customerId)
    }, [])

    const columns: GridColDef<AdminCustomer>[] = useMemo(
        () => [
            {
                field: "fullName",
                headerName: "Full Name",
                flex: 1,
                minWidth: 120,
                renderCell: (params) => (
                    <Box sx={{ textAlign: params.value === "-" ? "center" : "left", width: "100%" }}>
                        {params.value}
                    </Box>
                ),
            },
            {
                field: "broker",
                headerName: "Broker",
                flex: 1.2,
                minWidth: 180,
                renderCell: (params) => (
                    <Box sx={{ textAlign: params.value === "-" ? "center" : "left", width: "100%" }}>
                        {params.value}
                    </Box>
                ),
            },
            {
                field: "status",
                headerName: "Status",
                width: 100,
                renderCell: (params) => (
                    <StyledStatusChip
                        label={params.value}
                        status={params.value}
                        size="small"
                    />
                ),
            },
            {
                field: "email",
                headerName: "Email",
                flex: 1.2,
                minWidth: 200,
                renderCell: (params) => (
                    <Box sx={{ textAlign: params.value === "-" ? "center" : "left", width: "100%" }}>
                        {params.value}
                    </Box>
                ),
            },
            {
                field: "mobilePhone",
                headerName: "Mobile Phone",
                flex: 1,
                minWidth: 150,
                renderCell: (params) => (
                    <Box sx={{ textAlign: params.value === "-" ? "center" : "left", width: "100%" }}>
                        {params.value}
                    </Box>
                ),
            },
            {
                field: "homePhone",
                headerName: "Home Phone",
                flex: 1,
                minWidth: 150,
                renderCell: (params) => (
                    <Box sx={{ textAlign: params.value === "-" ? "center" : "left", width: "100%" }}>
                        {params.value}
                    </Box>
                ),
            },
            {
                field: "workPhone",
                headerName: "Work Phone",
                flex: 1,
                minWidth: 150,
                renderCell: (params) => (
                    <Box sx={{ textAlign: params.value === "-" ? "center" : "left", width: "100%" }}>
                        {params.value}
                    </Box>
                ),
            },
            {
                field: "actions",
                headerName: "",
                width: 180,
                sortable: false,
                filterable: false,
                disableColumnMenu: true,
                align: "right",
                renderCell: (params) => {
                    const isPending = params.row.status === "Pending"
                    return (
                        <StyledButtonGroup variant="outlined" size="small">
                            <Button
                                onClick={() => handleHoldingClick(params.row.id)}
                                disabled={isPending}
                            >
                                Holding
                            </Button>
                            <Button
                                onClick={() => handleProfileClick(params.row.id)}
                                disabled={isPending}
                            >
                                Profile
                            </Button>
                        </StyledButtonGroup>
                    )
                },
            },
        ],
        [handleHoldingClick, handleProfileClick]
    )

    if (isLoading) {
        return (
            <Container maxWidth="xl">
                <Box display="flex" justifyContent="center" alignItems="center" py={8}>
                    <CircularProgress />
                </Box>
            </Container>
        )
    }

    return (
        <Container maxWidth="xl">
            <Box sx={{ height: 600, width: "100%", py: 3 }}>
                <DataGrid
                    columns={columns}
                    rows={customers ?? []}
                    getRowId={(row) => row.id}
                    pageSize={100}
                    pageSizeOptions={[10, 25, 50, 100]}
                    sx={{
                        border: "1px solid",
                        borderColor: "divider",
                        borderRadius: 2,
                    }}
                />
            </Box>
        </Container>
    )
}

export default AdminCustomerList
