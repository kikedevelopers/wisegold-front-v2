import { useTabsNavigation } from "@/hooks/useTabsNavigation"
import { useMemo } from "react"
import { Badge } from "@mui/material"
import CustomerProfileRequest from "@/modules/Broker/components/CustomerProfileRequest"
import { useCustomerProfileRequests } from "@/modules/Broker/components/CustomerProfileRequest/hooks/useCustomerProfileRequests"
import Portfolio from "../components/Portfolio"

export const useHomeNavigation = () => {
    const { data: pendingRequests } = useCustomerProfileRequests()
    const pendingCount = pendingRequests?.length ?? 0

    const tabs = useMemo(() => {
        return [
            {
                label: "Portfolio",
                value: "portfolio",
                component: <Portfolio />,
            },
            {
                label: (
                    <Badge badgeContent={pendingCount} color="error" max={99}>
                        Customer Profile Request
                    </Badge>
                ),
                value: "CPR",
                component: <CustomerProfileRequest />,
            },
        ]
    }, [pendingCount])

    const { tabSelected, changeTabPosition } = useTabsNavigation({
        default_tab: "portfolio",
        tabs,
    })

    return {
        tabs,
        tabSelected,
        changeTabPosition,
    }
}