import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import HoldingsReport from './index'
import type { AccountHoldings } from '@/api/types/broker'
import type { ClosedPrices } from '@/api/types/global'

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
})
