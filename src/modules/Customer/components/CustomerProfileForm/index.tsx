import { useGetAuthenticatedUser } from "@/hooks/useGetAuthenticatedUser"
import { Box, Button, Container, Stack, Typography } from "@mui/material"
import Steps from "./components/Steps"
import Wrapper from "./components/Wrapper"
import { ArrowRightIcon } from "lucide-react"
import { useSteps } from "./hooks/useSteps"
import { useCustomerProfileFormStore } from "./hooks/useCustomerProfileForm.store"

const CustomerProfileForm = () => {
    const { step_config } = useCustomerProfileFormStore()
    const { data } = useGetAuthenticatedUser()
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
                    <Stack direction={"row"} justifyContent={"flex-end"} mt={2} >
                        <Button type="submit" form="onboarding-form" variant="contained" endIcon={<ArrowRightIcon size={18} />} >
                            Continue
                        </Button>
                    </Stack>
                </Box>

            </Container>
        </>
    )
}

export default CustomerProfileForm