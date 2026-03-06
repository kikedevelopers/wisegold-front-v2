import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import StepCustomer from './index'
import StepTestWrapper from '@/test/StepTestWrapper'
import { useCustomerProfileFormStore } from '../../hooks/useCustomerProfileForm.store'

const renderStepCustomer = () => {
    return render(
        <StepTestWrapper>
            <StepCustomer />
        </StepTestWrapper>
    )
}

describe('StepCustomer Integration Tests', () => {
    beforeEach(() => {
        useCustomerProfileFormStore.setState({
            customer_profile: {
                prefix: "",
                first_name: "",
                middle_name: "",
                last_name: "",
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
                step_active: 0,
                is_loading: false
            }
        })
    })

    describe('Rendering', () => {
        it('should render the form with all required fields', () => {
            renderStepCustomer()

            expect(screen.getByText('Personal data')).toBeInTheDocument()
            expect(screen.getByText('As it appears on your government-issued photo ID')).toBeInTheDocument()
            expect(screen.getByLabelText(/First Name/i)).toBeInTheDocument()
            expect(screen.getByLabelText(/Middle Name/i)).toBeInTheDocument()
            expect(screen.getByLabelText(/Last Name/i)).toBeInTheDocument()
            expect(screen.getAllByText('Date of Birth').length).toBeGreaterThan(0)
            expect(screen.getByText('You must be at least 18 years old')).toBeInTheDocument()
        })
    })

    describe('Form Validation', () => {
        it('should show validation errors when submitting empty form', async () => {
            const user = userEvent.setup()
            renderStepCustomer()

            const continueButton = screen.getByTestId('continue-button')
            await user.click(continueButton)

            await waitFor(() => {
                expect(screen.getByText(/First name is required/i)).toBeInTheDocument()
            })

            await waitFor(() => {
                expect(screen.getByText(/Last name is required/i)).toBeInTheDocument()
            })
        })

        it('should not show error for middle name when empty (optional field)', async () => {
            const user = userEvent.setup()
            renderStepCustomer()

            const firstNameInput = screen.getByLabelText(/First Name/i)
            const lastNameInput = screen.getByLabelText(/Last Name/i)

            await user.type(firstNameInput, 'John')
            await user.type(lastNameInput, 'Doe')

            const continueButton = screen.getByTestId('continue-button')
            await user.click(continueButton)

            await waitFor(() => {
                expect(screen.queryByText(/Middle name is required/i)).not.toBeInTheDocument()
            })
        })
    })

    describe('Form Submission Flow', () => {
        it('should update store and advance to next step on valid submission', async () => {
            useCustomerProfileFormStore.setState((state) => ({
                ...state,
                customer_profile: {
                    ...state.customer_profile,
                    prefix: "Mr.",
                }
            }))

            const user = userEvent.setup()
            renderStepCustomer()

            const firstNameInput = screen.getByLabelText(/First Name/i)
            const lastNameInput = screen.getByLabelText(/Last Name/i)

            await user.type(firstNameInput, 'John')
            await user.type(lastNameInput, 'Doe')

            const continueButton = screen.getByTestId('continue-button')
            await user.click(continueButton)

            await waitFor(() => {
                const state = useCustomerProfileFormStore.getState()
                expect(state.customer_profile.first_name).toBe('John')
                expect(state.customer_profile.last_name).toBe('Doe')
                expect(state.step_config.step_active).toBe(1)
            })
        })

        it('should save middle name when provided', async () => {
            useCustomerProfileFormStore.setState((state) => ({
                ...state,
                customer_profile: {
                    ...state.customer_profile,
                    prefix: "Mr.",
                }
            }))

            const user = userEvent.setup()
            renderStepCustomer()

            const firstNameInput = screen.getByLabelText(/First Name/i)
            const middleNameInput = screen.getByLabelText(/Middle Name/i)
            const lastNameInput = screen.getByLabelText(/Last Name/i)

            await user.type(firstNameInput, 'John')
            await user.type(middleNameInput, 'William')
            await user.type(lastNameInput, 'Doe')

            const continueButton = screen.getByTestId('continue-button')
            await user.click(continueButton)

            await waitFor(() => {
                const state = useCustomerProfileFormStore.getState()
                expect(state.customer_profile.first_name).toBe('John')
                expect(state.customer_profile.middle_name).toBe('William')
                expect(state.customer_profile.last_name).toBe('Doe')
            })
        })

        it('should trim whitespace from name fields', async () => {
            useCustomerProfileFormStore.setState((state) => ({
                ...state,
                customer_profile: {
                    ...state.customer_profile,
                    prefix: "Mr.",
                }
            }))

            const user = userEvent.setup()
            renderStepCustomer()

            const firstNameInput = screen.getByLabelText(/First Name/i)
            const lastNameInput = screen.getByLabelText(/Last Name/i)

            await user.type(firstNameInput, '  John  ')
            await user.type(lastNameInput, '  Doe  ')

            const continueButton = screen.getByTestId('continue-button')
            await user.click(continueButton)

            await waitFor(() => {
                const state = useCustomerProfileFormStore.getState()
                expect(state.customer_profile.first_name).toBe('John')
                expect(state.customer_profile.last_name).toBe('Doe')
            })
        })
    })

    describe('Initial Values', () => {
        it('should populate form with existing store values', () => {
            useCustomerProfileFormStore.setState((state) => ({
                ...state,
                customer_profile: {
                    ...state.customer_profile,
                    prefix: "Mr.",
                    first_name: "Existing",
                    middle_name: "User",
                    last_name: "Name",
                }
            }))

            renderStepCustomer()

            expect(screen.getByLabelText(/First Name/i)).toHaveValue('Existing')
            expect(screen.getByLabelText(/Middle Name/i)).toHaveValue('User')
            expect(screen.getByLabelText(/Last Name/i)).toHaveValue('Name')
        })
    })
})
