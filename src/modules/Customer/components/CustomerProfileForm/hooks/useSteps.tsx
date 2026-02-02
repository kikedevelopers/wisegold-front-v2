import { useLayoutEffect, useMemo } from "react"
import StepCustomer from "../steps/StepCustomer"
import StepNationality from "../steps/StepNationality"
import StepPhone from "../steps/StepPhone"
import StepEmployment from "../steps/StepEmployment"
import StepExperience from "../steps/StepExperience"
import StepAffiliants from "../steps/StepAffiliants"
import StepIdentityDocuments from "../steps/StepIdentityDocuments"
import { useGetAuthenticatedUser } from "@/hooks/useGetAuthenticatedUser"
import { useCustomerProfileFormStore } from "./useCustomerProfileForm.store"

const UPLOAD_ID_STEP_INDEX = 6

export const useSteps = () => {
    const { data: user } = useGetAuthenticatedUser()
    const setStepActive = useCustomerProfileFormStore((state) => state.setStepActive)

    useLayoutEffect(() => {
        if (user && "profile_details" in user && user.profile_details === "COMPLETED") {
            setStepActive(UPLOAD_ID_STEP_INDEX)
        }
    }, [user, setStepActive])

    const steps = useMemo(() => [
        {
            label: "Customer",
            component: <StepCustomer />
        },
        {
            label: "Nationality",
            component: <StepNationality />
        },
        {
            label: "Phone",
            component: <StepPhone />
        },
        {
            label: "Employment",
            component: <StepEmployment />
        },
        {
            label: "Experience",
            component: <StepExperience />
        },
        {
            label: "Affiliants",
            component: <StepAffiliants />
        },
        {
            label: "Upload ID",
            component: <StepIdentityDocuments />
        },
    ].map((step, index) => ({
        ...step,
        id: `step-${index + 1}`,
        index: (index + 1),
    })), [])

    const stepsLabels = useMemo(() => {
        return steps.map((step) => step.label)
    }, [steps])

    return { steps, stepsLabels }
}