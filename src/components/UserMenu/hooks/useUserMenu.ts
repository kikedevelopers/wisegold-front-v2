import { useCallback, useState } from "react"

export const useUserMenu = () => {
    const [menuAnchorEl, setMenuAnchorEl] = useState<HTMLElement | null>(null)

    const onOpenMenu = useCallback((anchorEl: HTMLElement) => {
        setMenuAnchorEl(anchorEl)
    }, [])

    const onCloseMenu = useCallback(() => setMenuAnchorEl(null), [])

    return {
        menuAnchorEl,
        onOpenMenu,
        onCloseMenu,
    }
}