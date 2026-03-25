import { LayoutDashboardIcon, UserRoundIcon, PercentIcon } from "lucide-react"
import { useMemo } from "react"
import { useLocation } from "react-router"
import { useGetAuthenticatedUser } from "@/hooks/useGetAuthenticatedUser"
import { isAdminUser, isBrokerUser } from "@/utils/typeGuards"

export const useSidebarNavigation = () => {
    const { pathname } = useLocation()
    const { data: user } = useGetAuthenticatedUser()

    const canAccessRates = isAdminUser(user) || isBrokerUser(user)

    const navigationItems = useMemo(() => {
        const items = [
            {
                id: "dashboard",
                name: "Dashboard",
                icon: <LayoutDashboardIcon />,
                path: "/",
                is_selected: (pathname === "/"),
            },
            {
                id: "customers",
                name: "Customers",
                icon: <UserRoundIcon />,
                path: "/customers",
                is_selected: (pathname === "/customers"),
            },
        ]

        if (canAccessRates) {
            items.push({
                id: "rates",
                name: "Rates",
                icon: <PercentIcon />,
                path: "/rates",
                is_selected: (pathname === "/rates"),
            })
        }

        return items
    }, [pathname, canAccessRates])

    return {
        navigationList: navigationItems
    }
}