import { useTabsNavigation } from "@/hooks/useTabsNavigation"
import { useMemo } from "react"
import Portfolio from "../components/Portfolio"
import ReviewID from "../components/ReviewID"

export const useHomeNavigation = () => {
    const tabs = useMemo(() => {
        return [
            {
                label: "Portfolio",
                value: "portfolio",
                component: <Portfolio />,
            },
            {
                label: "Review ID",
                value: "review-id",
                component: <ReviewID />,
            },
            {
                label: "Account Application Request",
                value: "AAR",
                component: <>Account Application Request</>,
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
