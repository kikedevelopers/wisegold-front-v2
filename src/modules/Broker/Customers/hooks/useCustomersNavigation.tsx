import { useMemo } from "react"
import { useTabsNavigation } from "@/hooks/useTabsNavigation"
import CustomerList from "../components/CustomerList"

export const useCustomersNavigation = () => {
    const tabs = useMemo(() => {
        return [
            {
                label: "Customer List",
                value: "list",
                component: <CustomerList />,
            },
            {
                label: "Customer Accounts",
                value: "accounts",
                component: <>Customer Accounts</>,
            },
        ]
    }, [])

    const { tabSelected, changeTabPosition } = useTabsNavigation({
        default_tab: "list",
        tabs,
    })

    return {
        tabs,
        tabSelected,
        changeTabPosition,
    }
}
