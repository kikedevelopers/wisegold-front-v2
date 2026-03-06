import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import StepExperience from './index'
import StepTestWrapper from '@/test/StepTestWrapper'
import { useCustomerProfileFormStore } from '../../hooks/useCustomerProfileForm.store'

const renderStepExperience = () => {
    return render(
        <StepTestWrapper>
            <StepExperience />
        </StepTestWrapper>
    )
}

const mockCountryColombia = {
    name: "Colombia",
    alpha_2: "CO",
    alpha_3: "COL",
    flag: "🇨🇴"
}

const mockStateAntioquia = {
    name: "Antioquia",
    country_code: "CO",
    code: "ANT"
}

const mockCityMedellin = {
    name: "Medellín",
    country_code: "CO",
    state_code: "ANT"
}

describe('StepExperience Integration Tests', () => {
    beforeEach(() => {
        useCustomerProfileFormStore.setState({
            customer_profile: {
                prefix: "Mr.",
                first_name: "John",
                middle_name: "",
                last_name: "Doe",
                date_birth: null as unknown as import('dayjs').Dayjs,
                contact: {
                    country_citizenship: mockCountryColombia,
                    country_residency: mockCountryColombia,
                    state_residency: mockStateAntioquia,
                    city_residency: mockCityMedellin,
                    address_1: "Calle 10 #20-30",
                    address_2: "",
                    zip_code: "050001",
                    mobile_phone: {
                        phone: "3001234567",
                        alpha: "CO",
                        calling_code: "+57"
                    },
                    work_phone: null,
                    home_phone: {
                        phone: "6041234567",
                        alpha: "CO",
                        calling_code: "+57"
                    },
                },
                employment: {
                    status: "retired",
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
                step_active: 4,
                is_loading: false
            }
        })
    })

    describe('Rendering', () => {
        it('should render the form with financial information section', () => {
            renderStepExperience()

            expect(screen.getByText('Financial Information')).toBeInTheDocument()
            expect(screen.getByText(/Provide the following information/i)).toBeInTheDocument()
        })

        it('should render source of funds section', () => {
            renderStepExperience()

            expect(screen.getByText('Specify your source Founds')).toBeInTheDocument()
        })

        it('should render investment experience section', () => {
            renderStepExperience()

            expect(screen.getByText('Choose the options that best reflect your investment experience')).toBeInTheDocument()
        })

        it('should show back button when step is greater than 0', () => {
            renderStepExperience()

            expect(screen.getByTestId('back-button')).toBeInTheDocument()
        })
    })

    describe('Form Submission Flow', () => {
        it('should update store and advance to next step with valid data', async () => {
            useCustomerProfileFormStore.setState((state) => ({
                ...state,
                customer_profile: {
                    ...state.customer_profile,
                    experience: {
                        estimated_annual_income: "annual_income_tier_2",
                        estimated_liquid_net_worth: "liquid_net_worth_tier_2",
                        estimated_net_worth: "net_worth_tier_2",
                        source_of_funds: "savings",
                        other_source_of_funds: "",
                        investment_experience: ["investment_experience_tier_1"],
                    }
                }
            }))

            const user = userEvent.setup()
            renderStepExperience()

            const continueButton = screen.getByTestId('continue-button')
            await user.click(continueButton)

            await waitFor(() => {
                const state = useCustomerProfileFormStore.getState()
                expect(state.step_config.step_active).toBe(5)
            })
        })

        it('should persist experience data to store on submission', async () => {
            useCustomerProfileFormStore.setState((state) => ({
                ...state,
                customer_profile: {
                    ...state.customer_profile,
                    experience: {
                        estimated_annual_income: "annual_income_tier_2",
                        estimated_liquid_net_worth: "liquid_net_worth_tier_2",
                        estimated_net_worth: "net_worth_tier_2",
                        source_of_funds: "savings",
                        other_source_of_funds: "Investments",
                        investment_experience: ["investment_experience_tier_1", "investment_experience_tier_2"],
                    }
                }
            }))

            const user = userEvent.setup()
            renderStepExperience()

            const continueButton = screen.getByTestId('continue-button')
            await user.click(continueButton)

            await waitFor(() => {
                const state = useCustomerProfileFormStore.getState()
                expect(state.customer_profile.experience.estimated_annual_income).toBe("annual_income_tier_2")
                expect(state.customer_profile.experience.source_of_funds).toBe("savings")
                expect(state.customer_profile.experience.other_source_of_funds).toBe("Investments")
            })
        })
    })

    describe('Back Navigation', () => {
        it('should go back to previous step when clicking back button', async () => {
            const user = userEvent.setup()
            renderStepExperience()

            const backButton = screen.getByTestId('back-button')
            await user.click(backButton)

            await waitFor(() => {
                const state = useCustomerProfileFormStore.getState()
                expect(state.step_config.step_active).toBe(3)
            })
        })
    })

    describe('Initial Values', () => {
        it('should populate form with existing store values', () => {
            useCustomerProfileFormStore.setState((state) => ({
                ...state,
                customer_profile: {
                    ...state.customer_profile,
                    experience: {
                        estimated_annual_income: "annual_income_tier_2",
                        estimated_liquid_net_worth: "liquid_net_worth_tier_2",
                        estimated_net_worth: "net_worth_tier_2",
                        source_of_funds: "savings",
                        other_source_of_funds: "Rental income",
                        investment_experience: ["investment_experience_tier_1"],
                    }
                }
            }))

            renderStepExperience()

            expect(screen.getByLabelText(/Another source of found/i)).toHaveValue('Rental income')
        })
    })
})
