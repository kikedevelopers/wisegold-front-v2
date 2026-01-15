import Form from "@component/Form"
import { Stack, Grid } from "@mui/material"
import Subtitle from "../../components/Subtitle"
import InputPhoneNumber from "@component/InputPhoneNumber"
import { useStepPhone } from "./hooks/useStepPhone"


const StepPhone = () => {
    const { control, errors, handleStepSubmit } = useStepPhone()
    return (
        <>
            <Form id="onboarding-form" onSubmit={handleStepSubmit}>
                <Stack spacing={4} >
                    <Grid container spacing={2} >
                        <Grid size={12} >
                            <Subtitle
                                label="Customer Phone Numbers"
                                description="Please provide valid and up-to-date phone numbers that can be used for verification or official communication. Include your mobile number at a minimum, and add home or work numbers if available."
                            />
                        </Grid>
                        <Grid size={12} >
                            <Stack spacing={2} maxWidth={`calc(100% / 3)`} >
                                <InputPhoneNumber
                                    label="Home Phone"
                                    isControlled
                                    control={control}
                                    controllerName="home_phone"
                                    error={!!errors.home_phone}
                                    helperText={errors.home_phone?.message}
                                />
                                <InputPhoneNumber
                                    label="Mobile Phone"
                                    isControlled
                                    control={control}
                                    controllerName="mobile_phone"
                                    error={!!errors.mobile_phone}
                                    helperText={errors.mobile_phone?.message}
                                />
                                <InputPhoneNumber
                                    label="Work Phone"
                                    isControlled
                                    control={control}
                                    controllerName="work_phone"
                                    error={!!errors.work_phone}
                                    helperText={errors.work_phone?.message}
                                />
                            </Stack>
                        </Grid>
                    </Grid>
                </Stack>
            </Form>
        </>
    )
}

export default StepPhone