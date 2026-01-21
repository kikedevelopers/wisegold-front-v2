import { LayoutDashboardIcon, UserRoundIcon } from "lucide-react"
import { useMemo } from "react"
import { useLocation } from "react-router"

export const useSidebarNavigation = () => {
    const { pathname } = useLocation()

    const brokerNavigation = useMemo(() => {
        return [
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
            }
        ]
    }, [pathname])

    const navigationList = useMemo(() => {
        return brokerNavigation
    }, [brokerNavigation])

    return {
        navigationList
    }
}