import { Button, Stack } from "@mui/material"
import type { FC, ReactNode } from "react"
import { useCustomerProfileFormStore } from "@/modules/Customer/components/CustomerProfileForm/hooks/useCustomerProfileForm.store"
import TestWrapper from "./TestWrapper"

interface StepTestWrapperProps {
    children: ReactNode
}

const StepTestWrapper: FC<StepTestWrapperProps> = ({ children }) => {
    const step_active = useCustomerProfileFormStore((state) => state.step_config.step_active)
    const setBackStep = useCustomerProfileFormStore((state) => state.setBackStep)

    return (
        <TestWrapper>
            {children}
            <Stack direction="row" justifyContent={step_active === 0 ? "flex-end" : "space-between"} mt={2}>
                {step_active > 0 && (
                    <Button variant="outlined" onClick={setBackStep} data-testid="back-button">
                        Back
                    </Button>
                )}
                <Button type="submit" form="onboarding-form" variant="contained" data-testid="continue-button">
                    Continue
                </Button>
            </Stack>
        </TestWrapper>
    )
}

export default StepTestWrapper
