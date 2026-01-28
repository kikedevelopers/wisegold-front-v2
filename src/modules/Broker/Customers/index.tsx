import { TabContext, TabPanel, TabList } from "@mui/lab"
import { Box, Container, Tab } from "@mui/material"
import { useCustomersNavigation } from "./hooks/useCustomersNavigation"

const Customers = () => {
    const { tabs, tabSelected, changeTabPosition } = useCustomersNavigation()

    return (
        <Container maxWidth="lg">
            <TabContext value={tabSelected?.value || ""}>
                <Box position="relative" borderBottom="1px solid" borderColor="divider">
                    <TabList onChange={(_, value) => changeTabPosition(value)}>
                        {tabs.map((tab, index) => (
                            <Tab key={`${tab.value}-${index}`} label={tab.label} value={tab.value} />
                        ))}
                    </TabList>
                </Box>
                {tabs.map((tab, index) => (
                    <TabPanel key={`${tab.value}-${index}`} value={tab.value}>
                        {tab.component}
                    </TabPanel>
                ))}
            </TabContext>
        </Container>
    )
}

export default Customers
