import Form from "@component/Form"
import { Stack } from "@mui/material"
import Subtitle from "../../components/Subtitle"
import CustomerAffiliations from "@/components/CustomerAffiliantions"
import { useStepAffiliants } from "./hooks/useStepAffiliants"

const StepAffiliants = () => {
    const { control, hasErrors, errorMessage, handleStepSubmit } = useStepAffiliants()

    return (
        <>
            <Form id="onboarding-form" onSubmit={handleStepSubmit}>
                <Stack spacing={4}>
                    <Stack mb={2}>
                        <Subtitle
                            label="Personal affiliations"
                        />
                    </Stack>
                    <CustomerAffiliations
                        isControlled
                        control={control}
                        error={hasErrors}
                        helperText={errorMessage}
                    />
                </Stack>
            </Form>
        </>
    )
}

export default StepAffiliants