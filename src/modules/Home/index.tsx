import { default as CustomerHome } from "@/modules/Customer/Home"
import { default as BrokerHome } from "@/modules/Broker/Home"
import { useGetAuthenticatedUser } from "@/hooks/useGetAuthenticatedUser"
import { isBrokerUser, isCustomerUser } from "@/utils/typeGuards"

const Home = () => {
    const { data } = useGetAuthenticatedUser()

    if (isCustomerUser(data)) {
        return <CustomerHome />
    }

    if (isBrokerUser(data)) {
        return <BrokerHome />
    }

    return (
        <>
            User type not found
        </>
    )
}

export default Home