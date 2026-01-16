import Form from "@component/Form"
import { Grid, Stack } from "@mui/material"
import Subtitle from "../../components/Subtitle"
import CustomerEmploymentStatus from "@component/CustomerEmploymentStatus"
import { useStepEmployment } from "./hooks/useStepEmployment"

const StepEmployment = () => {
    const { control, errors, handleStepSubmit, current_employment_status } = useStepEmployment()
    console.log(current_employment_status)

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
                                    isControlled
                                    control={control}
                                    error={!!errors.status}
                                    helperText={errors.status?.message}
                                />
                            </Stack>
                        </Grid>
                    </Grid>
                </Stack>
            </Form>
        </>
    )
}

export default StepEmployment