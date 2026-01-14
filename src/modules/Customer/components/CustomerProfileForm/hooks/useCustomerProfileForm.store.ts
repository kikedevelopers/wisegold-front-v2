import { create } from "zustand";
import type { CustomerProfileProps } from "../schemas/customerProfile.schema";
import { legalAge } from "@util/validation";

interface State {
    customer_profile: CustomerProfileProps,
    step_config: {
        step_active: number
    }
}

interface Actions {
    setStepCustomer: (props: Pick<CustomerProfileProps, "prefix" | "first_name" | "middle_name" | "last_name" | "date_birth">) => void
    setStepActive: (step: number) => void
}

export const useCustomerProfileFormStore = create<State & Actions>((set) => ({
    customer_profile: {
        prefix: "",
        first_name: "",
        middle_name: "",
        last_name: "",
        date_birth: legalAge.getInitialDate(),
    },
    step_config: {
        step_active: 1
    },
    setStepCustomer: (props) => {
        set((state) => ({
            ...state,
            customer_profile: {
                ...state.customer_profile,
                ...props,
            }
        }))
    },
    setStepActive: (step: number) => {
        set((state) => ({
            ...state,
            step_config: {
                ...state.step_config,
                step_active: step,
            }
        }))
    }
}))