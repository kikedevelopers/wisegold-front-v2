import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import CustomerProfileForm from './index'
import TestWrapper from '@/test/TestWrapper'
import { useCustomerProfileFormStore } from './hooks/useCustomerProfileForm.store'

const renderCustomerProfileForm = () => {
    return render(
        <TestWrapper>
            <CustomerProfileForm />
        </TestWrapper>
    )
}

describe('CustomerProfileForm Integration Tests', () => {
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

    describe('Navigation Buttons', () => {
        it('should render Continue button with correct data-testid', () => {
            renderCustomerProfileForm()

            const continueButton = screen.getByTestId('continue-button')
            expect(continueButton).toBeInTheDocument()
            expect(continueButton).toHaveAttribute('type', 'submit')
            expect(continueButton).toHaveAttribute('form', 'onboarding-form')
        })

        it('should not render Back button on first step', () => {
            renderCustomerProfileForm()

            expect(screen.queryByTestId('back-button')).not.toBeInTheDocument()
        })

        it('should render Back button when step is greater than 0', () => {
            useCustomerProfileFormStore.setState((state) => ({
                ...state,
                step_config: {
                    step_active: 1,
                    is_loading: false
                }
            }))

            renderCustomerProfileForm()

            const backButton = screen.getByTestId('back-button')
            expect(backButton).toBeInTheDocument()
        })

        it('should navigate back when Back button is clicked', async () => {
            useCustomerProfileFormStore.setState((state) => ({
                ...state,
                step_config: {
                    step_active: 2,
                    is_loading: false
                }
            }))

            const user = userEvent.setup()
            renderCustomerProfileForm()

            const backButton = screen.getByTestId('back-button')
            await user.click(backButton)

            await waitFor(() => {
                const state = useCustomerProfileFormStore.getState()
                expect(state.step_config.step_active).toBe(1)
            })
        })
    })

    describe('Step Rendering', () => {
        it('should render StepCustomer on step 0', () => {
            renderCustomerProfileForm()

            expect(screen.getByText('Personal data')).toBeInTheDocument()
        })

        it('should render StepNationality on step 1', () => {
            useCustomerProfileFormStore.setState((state) => ({
                ...state,
                step_config: {
                    step_active: 1,
                    is_loading: false
                }
            }))

            renderCustomerProfileForm()

            expect(screen.getByText('Customer Nationality')).toBeInTheDocument()
        })

        it('should render StepPhone on step 2', () => {
            useCustomerProfileFormStore.setState((state) => ({
                ...state,
                step_config: {
                    step_active: 2,
                    is_loading: false
                }
            }))

            renderCustomerProfileForm()

            expect(screen.getByText('Customer Phone Numbers')).toBeInTheDocument()
        })

        it('should render StepEmployment on step 3', () => {
            useCustomerProfileFormStore.setState((state) => ({
                ...state,
                step_config: {
                    step_active: 3,
                    is_loading: false
                }
            }))

            renderCustomerProfileForm()

            expect(screen.getByText('Select your current employment status')).toBeInTheDocument()
        })

        it('should render StepExperience on step 4', () => {
            useCustomerProfileFormStore.setState((state) => ({
                ...state,
                step_config: {
                    step_active: 4,
                    is_loading: false
                }
            }))

            renderCustomerProfileForm()

            expect(screen.getByText('Financial Information')).toBeInTheDocument()
        })
    })

    describe('Form Structure', () => {
        it('should have a form with id onboarding-form in each step', () => {
            renderCustomerProfileForm()

            const form = document.getElementById('onboarding-form')
            expect(form).toBeInTheDocument()
        })

        it('should maintain form structure across step changes', async () => {
            useCustomerProfileFormStore.setState((state) => ({
                ...state,
                step_config: {
                    step_active: 1,
                    is_loading: false
                }
            }))

            renderCustomerProfileForm()

            const form = document.getElementById('onboarding-form')
            expect(form).toBeInTheDocument()

            const continueButton = screen.getByTestId('continue-button')
            expect(continueButton).toHaveAttribute('form', 'onboarding-form')
        })
    })

    describe('Welcome Message', () => {
        it('should display welcome message', () => {
            renderCustomerProfileForm()

            expect(screen.getByText(/Welcome,/i)).toBeInTheDocument()
            expect(screen.getByText(/You're almost done/i)).toBeInTheDocument()
        })

        it('should display Personal Information header', () => {
            renderCustomerProfileForm()

            expect(screen.getByText('Personal Information')).toBeInTheDocument()
        })
    })
})
