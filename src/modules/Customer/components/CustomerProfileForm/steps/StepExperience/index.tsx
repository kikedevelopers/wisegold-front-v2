import Form from "@component/Form"
import { Grid, Stack } from "@mui/material"
import Subtitle from "../../components/Subtitle"
import { EstimatedAnnualIncome, EstimatedLiquidNetWorth, EstimatedNetWorth } from "@/components/FinancialInfo"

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
                            <Stack mb={2} >
                                <Subtitle
                                    label="Tell us about your investment background:"
                                    description="This information helps us understand your familiarity with different types of investments and tailor our services to your needs."
                                />
                            </Stack>
                            <Grid container spacing={2} >
                                {/* TODO: Add experience form fields */}
                            </Grid>
                        </Grid>
                    </Grid>
                </Stack>
            </Form>
        </>
    )
}

export default StepExperience
