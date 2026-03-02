import { TabContext, TabPanel, TabList } from "@mui/lab"
import { Box, Container, Tab, Badge, styled } from "@mui/material"
import { useHomeNavigation } from "./hooks/useHomeNavigation"
import { useTabBadgeCounts } from "./hooks/useTabBadgeCounts"

const TabBadge = styled(Badge)(({ theme }) => ({
    "& .MuiBadge-badge": {
        right: -14,
        top: 2,
        backgroundColor: theme.palette.error.main,
        color: theme.palette.error.contrastText,
        fontSize: "0.65rem",
        fontWeight: 600,
        minWidth: 18,
        height: 18,
        padding: "0 5px",
    },
}))

const TabLabel = styled("span")({
    position: "relative",
    paddingRight: 16,
    display: "inline-flex",
    alignItems: "center",
})

const Home = () => {
    const { tabs, tabSelected, changeTabPosition } = useHomeNavigation()
    const badgeCounts = useTabBadgeCounts()

    const getTabLabel = (label: string, count: number) => {
        if (count > 0) {
            return (
                <TabLabel>
                    <TabBadge badgeContent={count} max={99}>
                        <span>{label}</span>
                    </TabBadge>
                </TabLabel>
            )
        }
        return label
    }

    return (
        <>
            <Container maxWidth="xl">
                <TabContext value={(tabSelected?.value || "")} >
                    <Box
                        sx={{
                            // borderBottom: (theme) => `1px solid ${theme.palette.grey[300]}`,
                            width: "100%",
                            position: "relative",
                            overflowX: "unset"
                            // top: -1,
                        }}
                    >
                        <TabList
                            onChange={(_, value) => changeTabPosition(value)}
                            sx={{
                                minHeight: 48,
                                "& .MuiTabs-flexContainer": {
                                    gap: 2,
                                },
                                "& .MuiTab-root": {
                                    minWidth: 120,
                                    padding: "12px 24px",
                                    textTransform: "none",
                                    fontSize: "0.875rem",
                                    fontWeight: 500,
                                },
                            }}
                        >
                            {tabs.map((tab, index) => {
                                let badgeCount = 0
                                if (tab.value === "review-id") {
                                    badgeCount = badgeCounts.reviewIdCount
                                } else if (tab.value === "AAR") {
                                    badgeCount = badgeCounts.accountApplicationsCount
                                }
                                return (
                                    <Tab
                                        key={`${tab.value}-${index}`}
                                        label={getTabLabel(tab.label, badgeCount)}
                                        value={tab.value}
                                    />
                                )
                            })}
                        </TabList>
                        <Box sx={{
                            borderBottom: (theme) => `1px solid ${theme.palette.grey[300]}`,
                            position: "absolute",
                            bottom: 3,
                            right: "-9vw",
                            width: "100vw",
                        }} />
                    </Box>
                    {tabs.map((tab, index) => (
                        <TabPanel key={`${tab.value}-${index}`} value={tab.value}>
                            {tab.component}
                        </TabPanel>
                    ))}
                </TabContext>
            </Container>
        </>
    )
}

export default Home
