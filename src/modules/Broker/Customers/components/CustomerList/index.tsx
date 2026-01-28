import { type FC, useMemo } from "react"
import { Box, Button, ButtonGroup, CircularProgress } from "@mui/material"
import { Eye } from "lucide-react"
import { type GridColDef } from "@mui/x-data-grid"
import DataGrid from "@/components/DataGrid"
import { useCustomers } from "../../hooks/useCustomers"
import type { Client, ClientPhone } from "@/api/types/broker"

const formatPhone = (phone: ClientPhone | null): string => {
    if (!phone) return "N/A"
    return `+${phone.alpha} ${phone.phone}`
}

const CustomerList: FC = () => {
    const { data: customers, isLoading } = useCustomers()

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
                renderCell: () => (
                    <ButtonGroup variant="outlined" size="small">
                        <Button>See Dashboard</Button>
                        <Button endIcon={<Eye size={16} />}>Review</Button>
                    </ButtonGroup>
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
                pageSize={20}
            />
        </Box>
    )
}

export default CustomerList
