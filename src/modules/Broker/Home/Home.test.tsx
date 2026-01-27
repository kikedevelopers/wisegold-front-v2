import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { MemoryRouter } from 'react-router'
import Home from './index'

vi.mock('@/api/services/broker', () => ({
    listApplicationAccountPendingByBroker: vi.fn().mockResolvedValue([]),
    getGeneralStatusAccounts: vi.fn().mockResolvedValue({
        balance: { AU: 0, AG: 0, PT: 0, PD: 0, USD: 0 },
        metrics: {
            marketValueAccount: 0,
            outstandingFinancingBalance: 0,
            netEquityAtMarket: 0,
            excessEquityValue: 0,
        },
    }),
}))

vi.mock('@/api/services/global', () => ({
    getClosedPrices: vi.fn().mockResolvedValue({
        AU: 0,
        AG: 0,
        PT: 0,
        PD: 0,
    }),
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
            <MemoryRouter>
                {component}
            </MemoryRouter>
        </QueryClientProvider>
    )
}

describe('Broker Home', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    describe('Rendering', () => {
        it('should render the tabs', () => {
            renderWithProviders(<Home />)
            expect(screen.getByText('Portfolio')).toBeInTheDocument()
            expect(screen.getByText('Customer Profile Request')).toBeInTheDocument()
        })

        it('should render Portfolio tab as default', () => {
            renderWithProviders(<Home />)
            expect(screen.getByRole('tab', { name: /Portfolio/i })).toBeInTheDocument()
        })

        it('should render Customer Profile Request tab', () => {
            renderWithProviders(<Home />)
            expect(screen.getByRole('tab', { name: /Customer Profile Request/i })).toBeInTheDocument()
        })
    })

    describe('Tab Navigation', () => {
        it('should have Portfolio tab selected by default', () => {
            renderWithProviders(<Home />)
            const portfolioTab = screen.getByRole('tab', { name: /Portfolio/i })
            expect(portfolioTab).toHaveAttribute('aria-selected', 'true')
        })
    })
})
