import { useTabsNavigation } from "@/hooks/useTabsNavigation"
import { useMemo } from "react"
import CustomerProfileRequest from "@/modules/Broker/components/CustomerProfileRequest"
import Portfolio from "../components/Portfolio"

export const useHomeNavigation = () => {
    const tabs = useMemo(() => {
        return [
            {
                label: "Portfolio",
                value: "portfolio",
                component: <Portfolio />,
            },
            {
                label: "Customer Profile Request",
                value: "CPR",
                component: <CustomerProfileRequest />,
            },
        ]
    }, [])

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