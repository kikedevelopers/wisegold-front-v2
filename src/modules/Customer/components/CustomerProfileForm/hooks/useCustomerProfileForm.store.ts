import { create } from "zustand";
import type { CustomerProfileProps } from "../schemas/customerProfile.schema";
import { legalAge } from "@util/validation";

interface State {
    customer_profile: CustomerProfileProps,
    step_config: {
        step_active: number,
        is_loading: boolean
    }
}

interface Actions {
    setStepCustomer: (props: Pick<CustomerProfileProps, "prefix" | "first_name" | "middle_name" | "last_name" | "date_birth">) => void
    setStepContact: (props: Omit<CustomerProfileProps["contact"], "mobile_phone" | "work_phone" | "home_phone">) => void
    setStepPhone: (props: Pick<CustomerProfileProps["contact"], "mobile_phone" | "work_phone" | "home_phone">) => void
    setStepEmployment: (props: CustomerProfileProps["employment"]) => void
    setStepExperience: (props: CustomerProfileProps["experience"]) => void
    setStepAffiliations: (props: CustomerProfileProps["affiliations"]) => void
    setStepActive: (step: number) => void
    setBackStep: () => void
    setIsLoading: (isLoading: boolean) => void
}

export const useCustomerProfileFormStore = create<State & Actions>((set) => ({
    customer_profile: {
        prefix: "",
        first_name: "",
        middle_name: "",
        last_name: "",
        date_birth: legalAge.getInitialDate(),
        contact: {
            country_citizenship: null,
            country_residency: null,
            state_residency: null,
            city_residency: null,
            address_1: "",
            address_2: "",
            zip_code: "",
            mobile_phone: null,
            work_phone: null,
            home_phone: null,
        },
        employment: {
            status: "",
            company: null
        },
        experience: {
            estimated_annual_income: "",
            estimated_liquid_net_worth: "",
            estimated_net_worth: "",
            source_of_funds: "",
            other_source_of_funds: "",
            investment_experience: [],
        },
        affiliations: {
            affiliation_tier_1: undefined as unknown as boolean,
            affiliation_tier_2: undefined as unknown as boolean,
            affiliation_tier_3: undefined as unknown as boolean,
        }
    },
    step_config: {
        step_active: 6,
        is_loading: false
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
    setStepContact: (props) => {
        set((state) => ({
            ...state,
            customer_profile: {
                ...state.customer_profile,
                contact: {
                    ...state.customer_profile.contact,
                    ...props,
                }
            }
        }))
    },
    setStepPhone: (props) => {
        set((state) => ({
            ...state,
            customer_profile: {
                ...state.customer_profile,
                contact: {
                    ...state.customer_profile.contact,
                    ...props,
                }
            }
        }))
    },
    setStepEmployment: (props) => {
        set((state) => ({
            ...state,
            customer_profile: {
                ...state.customer_profile,
                employment: {
                    ...state.customer_profile.employment,
                    ...props,
                }
            }
        }))
    },
    setStepExperience: (props) => {
        set((state) => ({
            ...state,
            customer_profile: {
                ...state.customer_profile,
                experience: {
                    ...state.customer_profile.experience,
                    ...props,
                }
            }
        }))
    },
    setStepAffiliations: (props) => {
        set((state) => ({
            ...state,
            customer_profile: {
                ...state.customer_profile,
                affiliations: {
                    ...state.customer_profile.affiliations,
                    ...props,
                }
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
    },
    setBackStep: () => set((state) => {
        const newStep = (state.step_config.step_active - 1)
        const step = (newStep === 0) ? 0 : newStep
        return {
            ...state,
            step_config: {
                ...state.step_config,
                step_active: step,
            }
        }
    }),
    setIsLoading: (isLoading: boolean) => set((state) => ({
        ...state,
        step_config: {
            ...state.step_config,
            is_loading: isLoading,
        }
    }))
}))