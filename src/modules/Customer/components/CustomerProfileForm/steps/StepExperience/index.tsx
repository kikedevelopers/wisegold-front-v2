import Form from "@component/Form"
import { Grid, Stack } from "@mui/material"
import Subtitle from "../../components/Subtitle"
import { EstimatedAnnualIncome, EstimatedLiquidNetWorth, EstimatedNetWorth, SourceOfFunds, InvestmentExperience } from "@/components/FinancialInfo"
import TextField from "@component/TextField"

const StepExperience = () => {
    const handleStepSubmit = () => {
        console.log("StepExperience submit")
    }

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
                                <EstimatedAnnualIncome />
                                <EstimatedLiquidNetWorth />
                                <EstimatedNetWorth />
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
                                    <SourceOfFunds />
                                    <TextField
                                        label="Another source of found (optional)"
                                    />
                                </Grid>
                                <Grid size={12} >
                                    <Stack mb={2} >
                                        <Subtitle
                                            label="Choose the options that best reflect your investment experience"
                                            description="Indicate the types of financial products you have previously invested in, along with the durations of your experience and your level of knowledge"
                                        />
                                    </Stack>
                                    <InvestmentExperience label="" />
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
