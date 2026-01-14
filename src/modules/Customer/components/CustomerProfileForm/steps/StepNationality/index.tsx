import Form from "@component/Form"
import { Box, Grid, Stack, TextField, } from "@mui/material"
import Subtitle from "../../components/Subtitle"
import CountrySearch from "@component/CountrySearch"
import { IosSwitch } from "@component/Switch"

const StepNationality = () => {
    return (
        <>
            <Form id="onboarding-form" onSubmit={() => null}>
                <Stack spacing={4} >
                    <Grid container spacing={2} >
                        <Grid size={12} >
                            <Subtitle
                                label="Customer Nationality"
                            />
                        </Grid>
                        <Grid size={12} >
                            <Box maxWidth={380} >
                                <CountrySearch />
                            </Box>
                        </Grid>
                        <Grid size={12} >
                            <IosSwitch
                                label="Is your current country of residence different from your country of citizenship?"
                            />
                        </Grid>
                        <Grid size={12} >
                            <Box maxWidth={380} >
                                <CountrySearch />
                            </Box>
                        </Grid>
                    </Grid>
                    <Grid container spacing={2} >
                        <Grid size={12} >
                            <Subtitle
                                label="Customer Residential Address in Colombia"
                                description="Enter your complete physical address, including street, number, city, state/province, and postal code. This information must be verifiable."
                            />
                        </Grid>
                        <Grid size={4} >
                            <CountrySearch />
                        </Grid>
                        <Grid size={6} >
                            <CountrySearch />
                        </Grid>
                        <Grid offset={1} />
                        <Grid size={4} >
                            <CountrySearch />
                        </Grid>
                        <Grid size={6} >
                            <Stack direction={"row"} spacing={2} >
                                <TextField fullWidth />
                                <TextField fullWidth />
                            </Stack>
                        </Grid>
                    </Grid>
                </Stack>
            </Form>
        </>
    )
}

export default StepNationality