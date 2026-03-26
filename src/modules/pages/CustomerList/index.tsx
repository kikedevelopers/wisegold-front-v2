import { default as AdminCustomerList } from "@/modules/Admin/CustomerList"
import { default as BrokerCustomers } from "@/modules/Broker/Customers"
import { useGetAuthenticatedUser } from "@/hooks/useGetAuthenticatedUser"
import { isAdminUser, isBrokerUser, isAgentUser } from "@/utils/typeGuards"
import { Box, Typography } from "@mui/material"

const CustomerList = () => {
    const { data } = useGetAuthenticatedUser()

    if (isAdminUser(data)) {
        return <AdminCustomerList />
    }

    if (isBrokerUser(data)) {
        return <BrokerCustomers />
    }

    if (isAgentUser(data)) {
        return (
            <Box sx={{ p: 3 }}>
                <Typography>Agent Customer List - Coming Soon</Typography>
            </Box>
        )
    }

    return (
        <Box sx={{ p: 3 }}>
            <Typography>User type not found</Typography>
        </Box>
    )
}

export default CustomerList
