import { default as AdminCustomerAccountDetails } from "@/modules/Admin/CustomerAccountDetails"
import { useGetAuthenticatedUser } from "@/hooks/useGetAuthenticatedUser"
import { isAdminUser, isBrokerUser, isAgentUser } from "@/utils/typeGuards"
import { Box, Typography } from "@mui/material"

const CustomerAccountDetails = () => {
    const { data } = useGetAuthenticatedUser()

    if (isAdminUser(data)) {
        return <AdminCustomerAccountDetails />
    }

    if (isBrokerUser(data)) {
        return (
            <Box sx={{ p: 3 }}>
                <Typography>Broker Customer Account Details - Coming Soon</Typography>
            </Box>
        )
    }

    if (isAgentUser(data)) {
        return (
            <Box sx={{ p: 3 }}>
                <Typography>Agent Customer Account Details - Coming Soon</Typography>
            </Box>
        )
    }

    return (
        <Box sx={{ p: 3 }}>
            <Typography>User type not found</Typography>
        </Box>
    )
}

export default CustomerAccountDetails
