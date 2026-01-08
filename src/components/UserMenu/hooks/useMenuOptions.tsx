import { userLogout } from "@util/userLogout"
import { LogOutIcon } from "lucide-react"
import { useMemo } from "react"

export const useMenuOptions = () => {

    const options = useMemo(() => {
        return [
            {
                id: "logout",
                label: "Logout",
                icon: <LogOutIcon />,
                onClick: () => userLogout(),
            },
        ]
    }, [])

    return options
}