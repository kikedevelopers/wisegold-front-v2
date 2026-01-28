import { TabContext, TabPanel, TabList } from "@mui/lab"
import { Box, Container, Tab } from "@mui/material"
import { useHomeNavigation } from "./hooks/useHomeNavigation"

const Home = () => {
    const { tabs, tabSelected, changeTabPosition } = useHomeNavigation()

    return (
        <>
            <Container maxWidth="xl">
                <TabContext value={(tabSelected?.value || "")} >
                    <Box position={"relative"} borderBottom={`1px solid`} >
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
        </>
    )
}

export default Home
