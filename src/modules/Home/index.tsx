import { default as CustomerHome } from "@/modules/Customer/Home"
import { default as BrokerHome } from "@/modules/Broker/Home"
import { default as AdminHome } from "@/modules/Admin/Home"
import { useGetAuthenticatedUser } from "@/hooks/useGetAuthenticatedUser"
import { isAdminUser, isBrokerUser, isCustomerUser } from "@/utils/typeGuards"

const Home = () => {
    const { data } = useGetAuthenticatedUser()

    if (isCustomerUser(data)) {
        return <CustomerHome />
    }

    if (isBrokerUser(data)) {
        return <BrokerHome />
    }

    if (isAdminUser(data)) {
        return <AdminHome />
    }

    return (
        <>
            User type not found
        </>
    )
}

export default Home