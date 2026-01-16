import Form from "@component/Form"
import { Grid, Stack } from "@mui/material"
import Subtitle from "../../components/Subtitle"
import CustomerEmploymentStatus from "@component/CustomerEmploymentStatus"
import { useStepEmployment } from "./hooks/useStepEmployment"
import TextField from "@component/TextField"
import CountrySearch from "@component/CountrySearch"
import StateSearch from "@component/CountrySearch/components/StateSearch"
import CitySearch from "@component/CountrySearch/components/CitySearch"
import type { CountrySchemaBase, StateSchemaBase } from "@/shared/country.schema"

const EMPLOYMENT_STATUS_WITH_COMPANY = ["employed", "self-employed"]

const StepEmployment = () => {
    const {
        control,
        errors,
        handleStepSubmit,
        current_employment_status,
        company_country,
        company_state,
        handleSelectCompanyCountry,
        handleSelectCompanyState,
        handleSelectEmploymentStatus,
    } = useStepEmployment()

    const showCompanyForm = EMPLOYMENT_STATUS_WITH_COMPANY.includes(current_employment_status)

    console.log(errors)

    return (
        <>
            <Form id="onboarding-form" onSubmit={handleStepSubmit}>
                <Stack spacing={4} >
                    <Grid container spacing={2} >
                        <Grid size={4} >
                            <Stack mb={2}  >
                                <Subtitle
                                    label="Employment"
                                    description="Select your current employment status"
                                />
                            </Stack>
                            <Stack >
                                <CustomerEmploymentStatus
                                    error={!!errors.status}
                                    helperText={errors.status?.message}
                                    onChange={({ target }) => handleSelectEmploymentStatus(target.value)}
                                    value={current_employment_status}
                                />
                            </Stack>
                        </Grid>
                        {showCompanyForm && (
                            <Grid size={8} >
                                <Stack mb={2} >
                                    <Subtitle
                                        label="Provide your current employment details:"
                                        description="This includes the name of your employer, the type of business or industry you work in, and the business contact information. This information may be used for verification purposes."
                                    />
                                </Stack>
                                <Grid container spacing={2} >
                                    <Grid size={6} >
                                        <TextField
                                            label="Business Name"
                                            isControlled
                                            control={control}
                                            controllerName="company.name"
                                            error={!!errors.company?.name}
                                            helperText={errors.company?.name?.message}
                                        />
                                    </Grid>
                                    <Grid size={6} >
                                        <CitySearch
                                            label="City / Municipality"
                                            countryCode={company_country?.alpha_2}
                                            stateCode={company_state?.code}
                                            isControlled
                                            control={control}
                                            controllerName="company.city"
                                            error={!!errors.company?.city}
                                            helperText={errors.company?.city?.message}
                                        />
                                    </Grid>
                                    <Grid size={6} >
                                        <TextField
                                            label="Business Type"
                                            isControlled
                                            control={control}
                                            controllerName="company.type"
                                            error={!!errors.company?.type}
                                            helperText={errors.company?.type?.message}
                                        />
                                    </Grid>
                                    <Grid size={6} >
                                        <TextField
                                            label="Street Address"
                                            isControlled
                                            control={control}
                                            controllerName="company.address_1"
                                            error={!!errors.company?.address_1}
                                            helperText={errors.company?.address_1?.message}
                                        />
                                    </Grid>
                                    <Grid size={6} >
                                        <CountrySearch
                                            label="Country"
                                            value={company_country}
                                            onChange={(_, option) => handleSelectCompanyCountry(option as CountrySchemaBase)}
                                            error={!!errors.company?.country}
                                            helperText={errors.company?.country?.message}
                                        />
                                    </Grid>
                                    <Grid size={6} >
                                        <TextField
                                            label="Apartment, suite, unit"
                                            isControlled
                                            control={control}
                                            controllerName="company.address_2"
                                            error={!!errors.company?.address_2}
                                            helperText={errors.company?.address_2?.message}
                                        />
                                    </Grid>
                                    <Grid size={6} >
                                        <StateSearch
                                            label="State / Province / Department"
                                            value={company_state}
                                            onChange={(_, option) => handleSelectCompanyState(option as StateSchemaBase)}
                                            countryCode={company_country?.alpha_2}
                                            error={!!errors.company?.state}
                                            helperText={errors.company?.state?.message as string}
                                        />
                                    </Grid>
                                    <Grid size={6} >
                                        <TextField
                                            label="Zip Code / Postal Code"
                                            isControlled
                                            control={control}
                                            controllerName="company.zip_code"
                                            error={!!errors.company?.zip_code}
                                            helperText={errors.company?.zip_code?.message}
                                        />
                                    </Grid>
                                </Grid>
                            </Grid>
                        )}
                    </Grid>
                </Stack>
            </Form>
        </>
    )
}

export default StepEmployment