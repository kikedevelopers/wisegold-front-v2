import Form from "@component/Form"
import { Box, Grid, Stack } from "@mui/material"
import Subtitle from "../../components/Subtitle"
import CountrySearch from "@component/CountrySearch"
import StateSearch from "@component/CountrySearch/components/StateSearch"
import CitySearch from "@component/CountrySearch/components/CitySearch"
import { IosSwitch } from "@component/Switch"
import { useStepNationality } from "./hooks/useStepCustomer"
import { countrySchemaBase, type CountrySchemaBase, type StateSchemaBase } from "@/shared/country.schema"
import TextField from "@/components/TextField"

const StepNationality = () => {
    const { handleSelectCountryofCitizenship, handleSelectCountryofResidency, handleSelectStateofResidency, country_citizenship, country_residency, state_residency, isResidentDifferentFromCitizen, control, errors, handleStepSubmit } = useStepNationality()
    const isValidCountryCitizenship = countrySchemaBase.safeParse(country_citizenship).success

    return (
        <>
            <Form id="onboarding-form" onSubmit={handleStepSubmit}>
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
                                        value={country_residency}
                                        onChange={(_, option) => handleSelectCountryofResidency(option as CountrySchemaBase)}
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
                            <StateSearch
                                value={state_residency}
                                onChange={(_, option) => handleSelectStateofResidency(option as StateSchemaBase)}
                                controllerName="state_residency"
                                error={Boolean(errors.state_residency)}
                                helperText={errors.state_residency?.message as string}
                                countryCode={(country_residency?.alpha_2)}
                            />
                        </Grid>
                        <Grid size={6} >
                            <CitySearch
                                countryCode={(country_residency?.alpha_2)}
                                stateCode={state_residency?.code}
                                isControlled
                                control={control}
                                controllerName="city_residency"
                                error={Boolean(errors.city_residency)}
                                helperText={errors.city_residency?.message}
                            />
                        </Grid>
                        <Grid offset={1} />
                        <Grid size={4} >
                            <TextField
                                label="Street address"
                                isControlled
                                control={control}
                                controllerName="address_1"
                                error={Boolean(errors.address_1)}
                                helperText={errors.address_1?.message}
                            />
                        </Grid>
                        <Grid size={6} >
                            <Stack direction={"row"} spacing={2} >
                                <TextField
                                    label="Apartment, suite, unit."
                                    isControlled
                                    control={control}
                                    controllerName="address_2"
                                    error={Boolean(errors.address_2)}
                                    helperText={errors.address_2?.message}
                                />
                                <TextField
                                    fullWidth
                                    label="Zip Code"
                                    isControlled
                                    control={control}
                                    controllerName="zip_code"
                                    error={Boolean(errors.zip_code)}
                                    helperText={errors.zip_code?.message}
                                />
                            </Stack>
                        </Grid>
                    </Grid>
                </Stack>
            </Form>
        </>
    )
}

export default StepNationality