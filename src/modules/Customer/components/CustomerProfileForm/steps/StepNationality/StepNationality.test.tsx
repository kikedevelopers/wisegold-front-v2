import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import StepNationality from './index'
import StepTestWrapper from '@/test/StepTestWrapper'
import { useCustomerProfileFormStore } from '../../hooks/useCustomerProfileForm.store'

const renderStepNationality = () => {
    return render(
        <StepTestWrapper>
            <StepNationality />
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

describe('StepNationality Integration Tests', () => {
    beforeEach(() => {
        useCustomerProfileFormStore.setState({
            customer_profile: {
                prefix: "Mr.",
                first_name: "John",
                middle_name: "",
                last_name: "Doe",
                date_birth: null as unknown as import('dayjs').Dayjs,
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
                step_active: 1,
                is_loading: false
            }
        })
    })

    describe('Rendering', () => {
        it('should render the form with nationality section', () => {
            renderStepNationality()

            expect(screen.getByText('Customer Nationality')).toBeInTheDocument()
        })

        it('should show back button when step is greater than 0', () => {
            renderStepNationality()

            expect(screen.getByTestId('back-button')).toBeInTheDocument()
        })
    })

    describe('Form Validation', () => {
        it('should show validation errors when submitting without required fields', async () => {
            useCustomerProfileFormStore.setState((state) => ({
                ...state,
                customer_profile: {
                    ...state.customer_profile,
                    contact: {
                        ...state.customer_profile.contact,
                        country_citizenship: mockCountryColombia,
                        country_residency: mockCountryColombia,
                    }
                }
            }))

            const user = userEvent.setup()
            renderStepNationality()

            const continueButton = screen.getByTestId('continue-button')
            await user.click(continueButton)

            await waitFor(() => {
                expect(screen.getByText(/Address is required/i)).toBeInTheDocument()
            })
        })
    })

    describe('Form Submission Flow', () => {
        it('should update store and advance to next step on valid submission', async () => {
            useCustomerProfileFormStore.setState((state) => ({
                ...state,
                customer_profile: {
                    ...state.customer_profile,
                    contact: {
                        ...state.customer_profile.contact,
                        country_citizenship: mockCountryColombia,
                        country_residency: mockCountryColombia,
                        state_residency: mockStateAntioquia,
                        city_residency: mockCityMedellin,
                    }
                }
            }))

            const user = userEvent.setup()
            renderStepNationality()

            const addressInput = screen.getByLabelText(/Street address/i)
            const zipCodeInput = screen.getByLabelText(/Zip Code/i)

            await user.type(addressInput, 'Calle 10 #20-30')
            await user.type(zipCodeInput, '050001')

            const continueButton = screen.getByTestId('continue-button')
            await user.click(continueButton)

            await waitFor(() => {
                const state = useCustomerProfileFormStore.getState()
                expect(state.customer_profile.contact.address_1).toBe('Calle 10 #20-30')
                expect(state.customer_profile.contact.zip_code).toBe('050001')
                expect(state.step_config.step_active).toBe(2)
            })
        })

        it('should save optional address_2 when provided', async () => {
            useCustomerProfileFormStore.setState((state) => ({
                ...state,
                customer_profile: {
                    ...state.customer_profile,
                    contact: {
                        ...state.customer_profile.contact,
                        country_citizenship: mockCountryColombia,
                        country_residency: mockCountryColombia,
                        state_residency: mockStateAntioquia,
                        city_residency: mockCityMedellin,
                    }
                }
            }))

            const user = userEvent.setup()
            renderStepNationality()

            const addressInput = screen.getByLabelText(/Street address/i)
            const address2Input = screen.getByLabelText(/Apartment, suite, unit/i)
            const zipCodeInput = screen.getByLabelText(/Zip Code/i)

            await user.type(addressInput, 'Calle 10 #20-30')
            await user.type(address2Input, 'Apt 501')
            await user.type(zipCodeInput, '050001')

            const continueButton = screen.getByTestId('continue-button')
            await user.click(continueButton)

            await waitFor(() => {
                const state = useCustomerProfileFormStore.getState()
                expect(state.customer_profile.contact.address_1).toBe('Calle 10 #20-30')
                expect(state.customer_profile.contact.address_2).toBe('Apt 501')
                expect(state.customer_profile.contact.zip_code).toBe('050001')
            })
        })
    })

    describe('Back Navigation', () => {
        it('should go back to previous step when clicking back button', async () => {
            const user = userEvent.setup()
            renderStepNationality()

            const backButton = screen.getByTestId('back-button')
            await user.click(backButton)

            await waitFor(() => {
                const state = useCustomerProfileFormStore.getState()
                expect(state.step_config.step_active).toBe(0)
            })
        })
    })

    describe('Initial Values', () => {
        it('should populate form with existing store values', () => {
            useCustomerProfileFormStore.setState((state) => ({
                ...state,
                customer_profile: {
                    ...state.customer_profile,
                    contact: {
                        ...state.customer_profile.contact,
                        country_citizenship: mockCountryColombia,
                        country_residency: mockCountryColombia,
                        state_residency: mockStateAntioquia,
                        city_residency: mockCityMedellin,
                        address_1: "Existing Address",
                        address_2: "Suite 100",
                        zip_code: "12345",
                    }
                }
            }))

            renderStepNationality()

            expect(screen.getByLabelText(/Street address/i)).toHaveValue('Existing Address')
            expect(screen.getByLabelText(/Apartment, suite, unit/i)).toHaveValue('Suite 100')
            expect(screen.getByLabelText(/Zip Code/i)).toHaveValue('12345')
        })
    })
})
