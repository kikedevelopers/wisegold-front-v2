import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import StepEmployment from './index'
import StepTestWrapper from '@/test/StepTestWrapper'
import { useCustomerProfileFormStore } from '../../hooks/useCustomerProfileForm.store'

const renderStepEmployment = () => {
    return render(
        <StepTestWrapper>
            <StepEmployment />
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

describe('StepEmployment Integration Tests', () => {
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
                step_active: 3,
                is_loading: false
            }
        })
    })

    describe('Rendering', () => {
        it('should render the form with employment section', () => {
            renderStepEmployment()

            expect(screen.getByText('Employment')).toBeInTheDocument()
            expect(screen.getByText('Select your current employment status')).toBeInTheDocument()
        })

        it('should show back button when step is greater than 0', () => {
            renderStepEmployment()

            expect(screen.getByTestId('back-button')).toBeInTheDocument()
        })

        it('should not show company form when no employment status is selected', () => {
            renderStepEmployment()

            expect(screen.queryByText('Business Name')).not.toBeInTheDocument()
        })
    })

    describe('Employment Status Selection', () => {
        it('should show company form when employed status is selected', async () => {
            const user = userEvent.setup()
            renderStepEmployment()

            const employedRadio = screen.getByLabelText('Employed')
            await user.click(employedRadio)

            await waitFor(() => {
                expect(screen.getByText('Provide your current employment details:')).toBeInTheDocument()
            })
        })

        it('should show company form when self-employed status is selected', async () => {
            const user = userEvent.setup()
            renderStepEmployment()

            const selfEmployedRadio = screen.getByLabelText('Self employed')
            await user.click(selfEmployedRadio)

            await waitFor(() => {
                expect(screen.getByText('Provide your current employment details:')).toBeInTheDocument()
            })
        })

        it('should not show company form when retired status is selected', async () => {
            const user = userEvent.setup()
            renderStepEmployment()

            const retiredRadio = screen.getByLabelText('Retired')
            await user.click(retiredRadio)

            await waitFor(() => {
                expect(screen.queryByText('Provide your current employment details:')).not.toBeInTheDocument()
            })
        })
    })

    describe('Form Submission Flow', () => {
        it('should update store and advance to next step with non-employed status', async () => {
            const user = userEvent.setup()
            renderStepEmployment()

            const retiredRadio = screen.getByLabelText('Retired')
            await user.click(retiredRadio)

            const continueButton = screen.getByTestId('continue-button')
            await user.click(continueButton)

            await waitFor(() => {
                const state = useCustomerProfileFormStore.getState()
                expect(state.customer_profile.employment.status).toBe('retired')
                expect(state.step_config.step_active).toBe(4)
            })
        })

        it('should require company details when employed status is selected', async () => {
            const user = userEvent.setup()
            renderStepEmployment()

            const employedRadio = screen.getByLabelText('Employed')
            await user.click(employedRadio)

            const continueButton = screen.getByTestId('continue-button')
            await user.click(continueButton)

            await waitFor(() => {
                const state = useCustomerProfileFormStore.getState()
                expect(state.step_config.step_active).toBe(3)
            })
        })
    })

    describe('Back Navigation', () => {
        it('should go back to previous step when clicking back button', async () => {
            const user = userEvent.setup()
            renderStepEmployment()

            const backButton = screen.getByTestId('back-button')
            await user.click(backButton)

            await waitFor(() => {
                const state = useCustomerProfileFormStore.getState()
                expect(state.step_config.step_active).toBe(2)
            })
        })
    })

    describe('Initial Values', () => {
        it('should populate form with existing store values', () => {
            useCustomerProfileFormStore.setState((state) => ({
                ...state,
                customer_profile: {
                    ...state.customer_profile,
                    employment: {
                        status: "retired",
                        company: null
                    }
                }
            }))

            renderStepEmployment()

            const retiredRadio = screen.getByLabelText('Retired') as HTMLInputElement
            expect(retiredRadio.checked).toBe(true)
        })
    })
})
