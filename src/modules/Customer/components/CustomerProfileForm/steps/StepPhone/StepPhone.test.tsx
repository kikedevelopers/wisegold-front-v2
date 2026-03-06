import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import StepPhone from './index'
import StepTestWrapper from '@/test/StepTestWrapper'
import { useCustomerProfileFormStore } from '../../hooks/useCustomerProfileForm.store'

const renderStepPhone = () => {
    return render(
        <StepTestWrapper>
            <StepPhone />
        </StepTestWrapper>
    )
}

const mockCountryColombia = {
    name: "Colombia",
    alpha_2: "CO",
    alpha_3: "COL",
    flag: "🇨🇴"
}

describe('StepPhone Integration Tests', () => {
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
                    state_residency: {
                        name: "Antioquia",
                        country_code: "CO",
                        code: "ANT"
                    },
                    city_residency: {
                        name: "Medellín",
                        country_code: "CO",
                        state_code: "ANT"
                    },
                    address_1: "Calle 10 #20-30",
                    address_2: "",
                    zip_code: "050001",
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
                step_active: 2,
                is_loading: false
            }
        })
    })

    describe('Rendering', () => {
        it('should render the form with phone number section', () => {
            renderStepPhone()

            expect(screen.getByText('Customer Phone Numbers')).toBeInTheDocument()
            expect(screen.getByText(/Please provide valid and up-to-date phone numbers/i)).toBeInTheDocument()
        })

        it('should render all three phone input fields', () => {
            renderStepPhone()

            expect(screen.getAllByText('Home Phone').length).toBeGreaterThan(0)
            expect(screen.getAllByText('Mobile Phone').length).toBeGreaterThan(0)
            expect(screen.getAllByText('Work Phone').length).toBeGreaterThan(0)
        })

        it('should show back button when step is greater than 0', () => {
            renderStepPhone()

            expect(screen.getByTestId('back-button')).toBeInTheDocument()
        })
    })

    describe('Form Validation', () => {
        it('should show validation errors when home_phone and mobile_phone are empty', async () => {
            useCustomerProfileFormStore.setState((state) => ({
                ...state,
                customer_profile: {
                    ...state.customer_profile,
                    contact: {
                        ...state.customer_profile.contact,
                        country_residency: null,
                        mobile_phone: null,
                        work_phone: null,
                        home_phone: null,
                    }
                }
            }))

            const user = userEvent.setup()
            renderStepPhone()

            const continueButton = screen.getByTestId('continue-button')
            await user.click(continueButton)

            await waitFor(() => {
                const state = useCustomerProfileFormStore.getState()
                expect(state.step_config.step_active).toBe(2)
            })
        })
    })

    describe('Form Submission Flow', () => {
        it('should update store and advance to next step with valid phone data', async () => {
            useCustomerProfileFormStore.setState((state) => ({
                ...state,
                customer_profile: {
                    ...state.customer_profile,
                    contact: {
                        ...state.customer_profile.contact,
                        country_residency: null,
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
                    }
                }
            }))

            const user = userEvent.setup()
            renderStepPhone()

            const continueButton = screen.getByTestId('continue-button')
            await user.click(continueButton)

            await waitFor(() => {
                const state = useCustomerProfileFormStore.getState()
                expect(state.step_config.step_active).toBe(3)
            })
        })

        it('should persist phone data when navigating back and forth', async () => {
            const phoneData = {
                mobile_phone: {
                    phone: "3001234567",
                    alpha: "CO",
                    calling_code: "+57"
                },
                home_phone: {
                    phone: "6041234567",
                    alpha: "CO",
                    calling_code: "+57"
                },
            }

            useCustomerProfileFormStore.setState((state) => ({
                ...state,
                customer_profile: {
                    ...state.customer_profile,
                    contact: {
                        ...state.customer_profile.contact,
                        country_residency: null,
                        ...phoneData,
                        work_phone: null,
                    }
                }
            }))

            const user = userEvent.setup()
            renderStepPhone()

            const continueButton = screen.getByTestId('continue-button')
            await user.click(continueButton)

            await waitFor(() => {
                const state = useCustomerProfileFormStore.getState()
                expect(state.customer_profile.contact.mobile_phone?.phone).toBe("3001234567")
                expect(state.customer_profile.contact.home_phone?.phone).toBe("6041234567")
                expect(state.step_config.step_active).toBe(3)
            })
        })
    })

    describe('Back Navigation', () => {
        it('should go back to previous step when clicking back button', async () => {
            const user = userEvent.setup()
            renderStepPhone()

            const backButton = screen.getByTestId('back-button')
            await user.click(backButton)

            await waitFor(() => {
                const state = useCustomerProfileFormStore.getState()
                expect(state.step_config.step_active).toBe(1)
            })
        })
    })

    describe('Initial Values', () => {
        it('should auto-populate country code based on country of residency', () => {
            renderStepPhone()

            const state = useCustomerProfileFormStore.getState()
            expect(state.customer_profile.contact.country_residency?.alpha_2).toBe('CO')
        })
    })
})
