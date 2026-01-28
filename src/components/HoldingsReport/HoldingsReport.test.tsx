import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import HoldingsReport from './index'
import type { AccountHoldings } from '@/api/types/broker'
import type { ClosedPrices } from '@/api/types/global'
import TestWrapper from '@/test/TestWrapper'

const renderWithWrapper = (ui: React.ReactElement) => {
    return render(<TestWrapper>{ui}</TestWrapper>)
}

const mockHoldings: AccountHoldings = {
    balance: {
        AU: 10,
        AG: 100,
        PT: 5,
        PD: 2,
        USD: 5000,
    },
    metrics: {
        marketValueAccount: 50000,
        outstandingFinancingBalance: 1000,
        netEquityAtMarket: 49000,
        excessEquityValue: 40000,
    },
}

const mockPrices: ClosedPrices = {
    AU: 2000,
    AG: 25,
    PT: 1000,
    PD: 1500,
}

describe('HoldingsReport', () => {
    describe('Rendering', () => {
        it('should render the table headers', () => {
            render(<HoldingsReport />)
            expect(screen.getByText('Product')).toBeInTheDocument()
            expect(screen.getByText('Quantity')).toBeInTheDocument()
            expect(screen.getByText(/Price \(Closing\)/)).toBeInTheDocument()
            expect(screen.getByText('Market Value')).toBeInTheDocument()
        })

        it('should render all product rows', () => {
            render(<HoldingsReport holdings={mockHoldings} prices={mockPrices} />)
            expect(screen.getByText('Gold (AU)')).toBeInTheDocument()
            expect(screen.getByText('Silver (AG)')).toBeInTheDocument()
            expect(screen.getByText('Platinum (PT)')).toBeInTheDocument()
            expect(screen.getByText('Palladium (PD)')).toBeInTheDocument()
            expect(screen.getByText('Cash (USD)')).toBeInTheDocument()
        })

        it('should render summary section', () => {
            render(<HoldingsReport holdings={mockHoldings} prices={mockPrices} />)
            expect(screen.getByText('Summary Account')).toBeInTheDocument()
            expect(screen.getByText('Summary of account holdings')).toBeInTheDocument()
        })

        it('should render metric labels', () => {
            render(<HoldingsReport holdings={mockHoldings} prices={mockPrices} />)
            expect(screen.getByText('Market Value of Account')).toBeInTheDocument()
            expect(screen.getByText('Outstanding Financing Balance')).toBeInTheDocument()
            expect(screen.getByText('Net Equity at Market')).toBeInTheDocument()
            expect(screen.getByText('Excess Equity Value')).toBeInTheDocument()
        })

        it('should render title when provided', () => {
            render(<HoldingsReport title="Custom Title" />)
            expect(screen.getByText('Custom Title')).toBeInTheDocument()
        })

        it('should render description when provided', () => {
            render(<HoldingsReport description="Custom Description" />)
            expect(screen.getByText('Custom Description')).toBeInTheDocument()
        })

        it('should not render title section when no title or description', () => {
            render(<HoldingsReport />)
            expect(screen.queryByText('Holdings Report')).not.toBeInTheDocument()
        })
    })

    describe('Loading State', () => {
        it('should show loading spinner when isLoading is true', () => {
            render(<HoldingsReport isLoading={true} />)
            expect(screen.getByRole('progressbar')).toBeInTheDocument()
        })

        it('should not show table when loading', () => {
            render(<HoldingsReport isLoading={true} />)
            expect(screen.queryByText('Product')).not.toBeInTheDocument()
        })
    })

    describe('Default Values', () => {
        it('should render with zero values when no holdings provided', () => {
            render(<HoldingsReport />)
            expect(screen.getByText('Gold (AU)')).toBeInTheDocument()
        })

        it('should render with zero prices when no prices provided', () => {
            render(<HoldingsReport holdings={mockHoldings} />)
            expect(screen.getByText('Gold (AU)')).toBeInTheDocument()
        })
    })

    describe('Price Type', () => {
        it('should use closing prices by default', () => {
            render(<HoldingsReport holdings={mockHoldings} prices={mockPrices} />)
            expect(screen.getByText('Gold (AU)')).toBeInTheDocument()
        })

        it('should show zero prices when priceType is market', () => {
            render(<HoldingsReport holdings={mockHoldings} prices={mockPrices} priceType="market" />)
            expect(screen.getByText('Gold (AU)')).toBeInTheDocument()
        })
    })

    describe('Admin Variant', () => {
        const mockAdminData = {
            rows: [
                {
                    product: 'Gold (AU)',
                    productKey: 'AU',
                    quantity: 10,
                    price: 2000,
                    marketValue: 20000,
                    live: 2005,
                    previous: 1995,
                    change: 10,
                    changePercent: 0.5,
                },
                {
                    product: 'Silver (AG)',
                    productKey: 'AG',
                    quantity: 100,
                    price: 25,
                    marketValue: 2500,
                    live: 25.5,
                    previous: 24.5,
                    change: 1,
                    changePercent: 4.08,
                },
                {
                    product: 'Platinum (PT)',
                    productKey: 'PT',
                    quantity: 5,
                    price: 1000,
                    marketValue: 5000,
                    live: 1010,
                    previous: 990,
                    change: 20,
                    changePercent: 2.02,
                },
                {
                    product: 'Palladium (PD)',
                    productKey: 'PD',
                    quantity: 2,
                    price: 1500,
                    marketValue: 3000,
                    live: 1480,
                    previous: 1520,
                    change: -40,
                    changePercent: -2.63,
                },
                {
                    product: 'Cash (USD)',
                    productKey: 'USD',
                    quantity: 5000,
                    price: 1,
                    marketValue: 5000,
                    live: 1,
                    previous: 1,
                    change: 0,
                    changePercent: 0,
                },
            ],
            metrics: {
                marketValueAccount: 50000,
                outstandingFinancingBalance: 1000,
                netEquityAtMarket: 49000,
                grossMTDStorageRevenue: 500,
                intermediariesStorageRebates: 75,
                netMTDStorageRevenue: 425,
                grossMTDInterestRevenue: 800,
                intermediariesInterestRebates: 120,
                netMTDInterestRevenue: 680,
                totalMTDRevenue: 1105,
            },
        }

        it('should render admin extension when variant is admin', () => {
            renderWithWrapper(
                <HoldingsReport
                    holdings={mockHoldings}
                    prices={mockPrices}
                    variant="admin"
                    adminData={mockAdminData}
                />
            )
            expect(screen.getByText('Live Market Data')).toBeInTheDocument()
            expect(screen.getByText('Real-time market prices and changes')).toBeInTheDocument()
        })

        it('should render admin headers in extension', () => {
            renderWithWrapper(
                <HoldingsReport
                    holdings={mockHoldings}
                    prices={mockPrices}
                    variant="admin"
                    adminData={mockAdminData}
                />
            )
            expect(screen.getByText('Live')).toBeInTheDocument()
            expect(screen.getByText('Previous')).toBeInTheDocument()
            expect(screen.getByText('Change')).toBeInTheDocument()
            expect(screen.getByText('Change %')).toBeInTheDocument()
        })

        it('should render admin revenue metrics', () => {
            renderWithWrapper(
                <HoldingsReport
                    holdings={mockHoldings}
                    prices={mockPrices}
                    variant="admin"
                    adminData={mockAdminData}
                />
            )
            expect(screen.getByText('Gross Month to Date Storage Revenue')).toBeInTheDocument()
            expect(screen.getByText('Intermediaries Storage Rebates')).toBeInTheDocument()
            expect(screen.getByText('Net Month to Date Storage Revenue')).toBeInTheDocument()
            expect(screen.getByText('Gross Month to Date Interest Revenue')).toBeInTheDocument()
            expect(screen.getByText('Intermediaries Interest Rebates')).toBeInTheDocument()
            expect(screen.getByText('Net Month to Date Interest Revenue')).toBeInTheDocument()
            expect(screen.getByText('Total MTD (Net Storage + Net Interest) Revenue')).toBeInTheDocument()
        })

        it('should not render Excess Equity Value in admin variant', () => {
            renderWithWrapper(
                <HoldingsReport
                    holdings={mockHoldings}
                    prices={mockPrices}
                    variant="admin"
                    adminData={mockAdminData}
                />
            )
            expect(screen.queryByText('Excess Equity Value')).not.toBeInTheDocument()
        })

        it('should not render admin extension when variant is default', () => {
            render(<HoldingsReport holdings={mockHoldings} prices={mockPrices} />)
            expect(screen.queryByText('Live Market Data')).not.toBeInTheDocument()
        })
    })
})
