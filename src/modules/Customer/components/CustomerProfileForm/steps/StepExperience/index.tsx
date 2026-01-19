import Form from "@component/Form"
import { Grid, Stack } from "@mui/material"
import Subtitle from "../../components/Subtitle"
import { EstimatedAnnualIncome, EstimatedLiquidNetWorth, EstimatedNetWorth, SourceOfFunds, InvestmentExperience } from "@/components/FinancialInfo"
import TextField from "@component/TextField"
import { useStepExperience } from "./hooks/useStepExperience"

const StepExperience = () => {
    const { control, errors, handleStepSubmit } = useStepExperience()

    return (
        <>
            <Form id="onboarding-form" onSubmit={handleStepSubmit}>
                <Stack spacing={4} >
                    <Grid container spacing={2} >
                        <Grid size={6} >
                            <Stack mb={2} >
                                <Subtitle
                                    label="Financial Information"
                                    description="Provide the following information regarding you financial information"
                                />
                            </Stack>
                            <Stack spacing={3} >
                                <EstimatedAnnualIncome
                                    isControlled
                                    control={control}
                                    controllerName="estimated_annual_income"
                                    error={!!errors.estimated_annual_income}
                                    helperText={errors.estimated_annual_income?.message}
                                />
                                <EstimatedLiquidNetWorth
                                    isControlled
                                    control={control}
                                    controllerName="estimated_liquid_net_worth"
                                    error={!!errors.estimated_liquid_net_worth}
                                    helperText={errors.estimated_liquid_net_worth?.message}
                                />
                                <EstimatedNetWorth
                                    isControlled
                                    control={control}
                                    controllerName="estimated_net_worth"
                                    error={!!errors.estimated_net_worth}
                                    helperText={errors.estimated_net_worth?.message}
                                />
                            </Stack>
                        </Grid>
                        <Grid size={6} >
                            <Stack spacing={3} >
                                <Grid size={12} >
                                    <Stack mb={2} >
                                        <Subtitle
                                            label="Specify your source Founds"
                                            description="This referers to the origin of the money involved in this operatios"
                                        />
                                    </Stack>
                                    <SourceOfFunds
                                        isControlled
                                        control={control}
                                        controllerName="source_of_funds"
                                        error={!!errors.source_of_funds}
                                        helperText={errors.source_of_funds?.message}
                                    />
                                    <TextField
                                        label="Another source of found (optional)"
                                        isControlled
                                        control={control}
                                        controllerName="other_source_of_funds"
                                        error={!!errors.other_source_of_funds}
                                        helperText={errors.other_source_of_funds?.message}
                                    />
                                </Grid>
                                <Grid size={12} >
                                    <Stack mb={2} >
                                        <Subtitle
                                            label="Choose the options that best reflect your investment experience"
                                            description="Indicate the types of financial products you have previously invested in, along with the durations of your experience and your level of knowledge"
                                        />
                                    </Stack>
                                    <InvestmentExperience
                                        label=""
                                        isControlled
                                        control={control}
                                        controllerName="investment_experience"
                                        error={!!errors.investment_experience}
                                        helperText={errors.investment_experience?.message}
                                    />
                                </Grid>
                            </Stack>
                        </Grid>
                    </Grid>
                </Stack>
            </Form>
        </>
    )
}

export default StepExperience
