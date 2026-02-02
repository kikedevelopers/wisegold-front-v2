import { useGetAuthenticatedUser } from "@/hooks/useGetAuthenticatedUser"
import { Box, Button, Container, Stack, Typography } from "@mui/material"
import Steps from "./components/Steps"
import Wrapper from "./components/Wrapper"
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react"
import { useSteps } from "./hooks/useSteps"
import { useCustomerProfileFormStore } from "./hooks/useCustomerProfileForm.store"
import { useShallow } from "zustand/shallow"

const CustomerProfileForm = () => {
    const { step_config } = useCustomerProfileFormStore(useShallow((state) => ({
        step_config: state.step_config,
    })))
    const isLoading = step_config.is_loading
    const setBackStep = useCustomerProfileFormStore((state) => state.setBackStep)
    const { data } = useGetAuthenticatedUser()
    console.log(data)
    const { stepsLabels, steps } = useSteps()
    const stepSelected = steps[step_config.step_active]

    return (
        <>
            <Container sx={{ pt: 2 }} >
                <Stack lineHeight={1.8} >
                    <Box sx={{
                        fontWeight: "bold"
                    }} >Welcome, {data?.email}</Box>
                    <Box> You're almost done. Fill in the remaining fields to help us tailor our services to your needs. </Box>
                </Stack>

                <Stack direction={"row"} alignItems={"center"} justifyContent={"space-between"} width={"100%"} mt={4} >
                    <Typography flex={1} fontWeight={"bold"} variant="body1" >
                        Personal Information
                    </Typography>
                    <Steps steps={stepsLabels} stepActive={step_config.step_active} />
                </Stack>

                <Box mt={3} >
                    <Wrapper>
                        {stepSelected.component}
                    </Wrapper>
                    <Stack direction={"row"} justifyContent={step_config.step_active === 0 ? "flex-end" : "space-between"} mt={2} >
                        {(step_config.step_active > 0) && (
                            <Button variant="outlined" startIcon={<ArrowLeftIcon size={18} />} onClick={setBackStep} data-testid="back-button" loading={isLoading} >
                                Back
                            </Button>
                        )}
                        <Button type="submit" form="onboarding-form" variant="contained" endIcon={<ArrowRightIcon size={18} />} data-testid="continue-button" loading={isLoading} >
                            Continue
                        </Button>
                    </Stack>
                </Box>

            </Container>
        </>
    )
}

export default CustomerProfileForm