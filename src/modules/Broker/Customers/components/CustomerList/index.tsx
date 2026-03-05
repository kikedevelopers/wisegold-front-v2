import { type FC, useMemo, useState } from "react"
import { Box, Button, ButtonGroup, CircularProgress, styled } from "@mui/material"
import { Eye } from "lucide-react"
import { type GridColDef } from "@mui/x-data-grid"
import DataGrid from "@/components/DataGrid"
import { useCustomers } from "../../hooks/useCustomers"
import type { Client, ClientPhone } from "@/api/types/broker"
import { CustomerDetailsModal } from "../CustomerDetailsModal"

const StyledButtonGroup = styled(ButtonGroup)(({ theme }) => ({
    "& .MuiButton-root": {
        textTransform: "none",
        fontSize: "0.8125rem",
        fontWeight: 500,
        borderColor: theme.palette.grey[300],
        color: theme.palette.text.primary,
        padding: "4px 12px",
        "&:hover": {
            backgroundColor: theme.palette.grey[50],
            borderColor: theme.palette.grey[400],
        },
    },
}))

const formatPhone = (phone: ClientPhone | null): string => {
    if (!phone) return "N/A"
    return `+${phone.alpha} ${phone.phone}`
}

const CustomerList: FC = () => {
    const { data: customers, isLoading } = useCustomers()
    const [selectedClientId, setSelectedClientId] = useState<string | null>(null)
    const [isModalOpen, setIsModalOpen] = useState(false)

    const handleReviewClick = (clientId: string) => {
        setSelectedClientId(clientId)
        setIsModalOpen(true)
    }

    const handleCloseModal = () => {
        setIsModalOpen(false)
        setSelectedClientId(null)
    }

    const columns: GridColDef<Client>[] = useMemo(
        () => [
            {
                field: "name",
                headerName: "Name",
                flex: 1,
                minWidth: 150,
            },
            {
                field: "email",
                headerName: "Email",
                flex: 1,
                minWidth: 200,
                valueGetter: (value: string | null) => value ?? "N/A",
            },
            {
                field: "phone",
                headerName: "Phone",
                flex: 1,
                minWidth: 150,
                valueGetter: (value: ClientPhone | null) => formatPhone(value),
            },
            {
                field: "actions",
                headerName: "",
                width: 230,
                sortable: false,
                filterable: false,
                disableColumnMenu: true,
                align: "right",
                renderCell: (params) => (
                    <StyledButtonGroup variant="outlined" size="small">
                        <Button>See Dashboard</Button>
                        <Button endIcon={<Eye size={16} />} onClick={() => handleReviewClick(params.row.id)}>
                            Review
                        </Button>
                    </StyledButtonGroup>
                ),
            },
        ],
        []
    )

    if (isLoading) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" py={8}>
                <CircularProgress />
            </Box>
        )
    }

    return (
        <Box sx={{ height: 600, width: "100%" }}>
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
            <CustomerDetailsModal
                open={isModalOpen}
                onClose={handleCloseModal}
                clientId={selectedClientId}
            />
        </Box>
    )
}

export default CustomerList
