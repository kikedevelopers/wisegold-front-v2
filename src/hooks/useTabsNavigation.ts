import { useMemo, type ReactNode } from "react";
import { useQueryParams } from "./useQueryParams"

interface Props {
    param_name?: string;
    default_tab: string;
    tabs: Array<{
        label: ReactNode;
        value: string;
        component: ReactNode;
    }>
}

export const useTabsNavigation = (props?: Props) => {
    const { param_name = "tab", default_tab = "", tabs = [] } = (props || {}) as Props

    const { queryParams, setQueryParams } = useQueryParams({
        defaultQueryParams: {
            [param_name]: default_tab,
        }
    })

    const tabSelected = useMemo(() => {
        const currentTab = queryParams.get(param_name) || default_tab
        return tabs.find((tab) => tab.value === currentTab)
    }, [queryParams, tabs, param_name, default_tab])

    const changeTabPosition = (tabValue: string) => {
        setQueryParams((prev) => {
            prev.set(param_name, tabValue)
            return prev
        })
    }

    return {
        tabSelected,
        changeTabPosition,
    }
}