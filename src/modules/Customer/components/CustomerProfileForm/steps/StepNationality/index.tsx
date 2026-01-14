import Form from "@component/Form"
import { Box, Grid, Stack, TextField, } from "@mui/material"
import Subtitle from "../../components/Subtitle"
import CountrySearch from "@component/CountrySearch"
import StateSearch from "@component/CountrySearch/components/StateSearch"
import CitySearch from "@component/CountrySearch/components/CitySearch"
import { IosSwitch } from "@component/Switch"
import { useStepNationality } from "./hooks/useStepCustomer"
import { countrySchemaBase, type CountrySchemaBase } from "@/shared/country.schema"

const StepNationality = () => {
    const { handleSelectCountryofCitizenship, country_citizenship, isResidentDifferentFromCitizen, control, errors } = useStepNationality()
    const isValidCountryCitizenship = countrySchemaBase.safeParse(country_citizenship).success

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
                                <CountrySearch
                                    value={country_citizenship}
                                    onChange={(_, option) => handleSelectCountryofCitizenship(option as CountrySchemaBase)}
                                    controllerName="country_citizenship"
                                    error={Boolean(errors.country_citizenship)}
                                    helperText={errors.country_citizenship?.message}
                                />
                            </Box>
                        </Grid>
                        {isValidCountryCitizenship && (
                            <Grid size={12} >
                                <IosSwitch
                                    value={isResidentDifferentFromCitizen}
                                    label="Is your current country of residence different from your country of citizenship?"
                                    isControlled
                                    control={control}
                                    controllerName="isResidentDifferentFromCitizen"
                                    error={Boolean(errors.isResidentDifferentFromCitizen)}
                                    helperText={errors.isResidentDifferentFromCitizen?.message}
                                />
                            </Grid>
                        )}
                        {isResidentDifferentFromCitizen && (
                            <Grid size={12} >
                                <Box maxWidth={380} >
                                    <CountrySearch
                                        isControlled
                                        control={control}
                                        controllerName="country_residency"
                                        error={Boolean(errors.country_residency)}
                                        helperText={errors.country_residency?.message}
                                    />
                                </Box>
                            </Grid>
                        )}
                    </Grid>
                    <Grid container spacing={2} >
                        <Grid size={12} >
                            <Subtitle
                                label="Customer Residential Address in Colombia"
                                description="Enter your complete physical address, including street, number, city, state/province, and postal code. This information must be verifiable."
                            />
                        </Grid>
                        <Grid size={4} >
                            <StateSearch />
                        </Grid>
                        <Grid size={6} >
                            {/* <CitySearch /> */}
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