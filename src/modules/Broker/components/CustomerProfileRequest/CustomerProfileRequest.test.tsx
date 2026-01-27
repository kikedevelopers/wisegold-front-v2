import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import CustomerProfileRequest from './index'

vi.mock('@/api/services/broker', () => ({
    listApplicationAccountPendingByBroker: vi.fn().mockResolvedValue([
        {
            account_id: '123',
            created_at: '2025-12-29T17:42:14',
            number: 617994,
            profile_application: { created_at: null },
            status: 'broker_review_pending',
            type: 'individual',
        },
    ]),
}))

const createTestQueryClient = () =>
    new QueryClient({
        defaultOptions: {
            queries: {
                retry: false,
            },
        },
    })

const renderWithProviders = (component: React.ReactNode) => {
    const queryClient = createTestQueryClient()
    return render(
        <QueryClientProvider client={queryClient}>
            {component}
        </QueryClientProvider>
    )
}

describe('CustomerProfileRequest', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    describe('Rendering', () => {
        it('should render the title', () => {
            renderWithProviders(<CustomerProfileRequest />)
            expect(screen.getByText('Customer Profile Request')).toBeInTheDocument()
        })

        it('should render the description', () => {
            renderWithProviders(<CustomerProfileRequest />)
            expect(screen.getByText(/Detailed report showing/i)).toBeInTheDocument()
        })

        it('should render table headers after loading', async () => {
            renderWithProviders(<CustomerProfileRequest />)
            await waitFor(() => {
                expect(screen.getByText('Account Type')).toBeInTheDocument()
            })
            expect(screen.getByText('Status')).toBeInTheDocument()
            expect(screen.getByText('Date')).toBeInTheDocument()
        })
    })

    describe('Loading State', () => {
        it('should show loading spinner initially', () => {
            renderWithProviders(<CustomerProfileRequest />)
            expect(screen.getByRole('progressbar')).toBeInTheDocument()
        })
    })

    describe('Data Display', () => {
        it('should render request data after loading', async () => {
            renderWithProviders(<CustomerProfileRequest />)
            await waitFor(() => {
                expect(screen.getByText('Individual')).toBeInTheDocument()
            })
            expect(screen.getByText('Broker Review Pending')).toBeInTheDocument()
        })

        it('should render Review button', async () => {
            renderWithProviders(<CustomerProfileRequest />)
            await waitFor(() => {
                expect(screen.getByRole('button', { name: /Review/i })).toBeInTheDocument()
            })
        })
    })
})
