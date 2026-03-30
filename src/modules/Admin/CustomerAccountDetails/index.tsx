import { Container } from "@mui/material"
import { useMemo } from "react"
import { useCustomerAccountDetails } from "./hooks/useCustomerAccountDetails"
import { LoadingState } from "./components/LoadingState"
import { ErrorState } from "./components/ErrorState"
import { EmptyAccountsState } from "./components/EmptyAccountsState"
import { AccountHeader } from "./components/AccountHeader"
import { PortfolioSection } from "./components/PortfolioSection"

const AdminCustomerAccountDetails = () => {
    const {
        clientDetails,
        transactionDetails,
        isLoadingClient,
        isErrorClient,
        isLoadingTransaction,
        isErrorTransaction,
        accountIdFromQuery,
        setAccountId,
    } = useCustomerAccountDetails()

    const availableBalance = useMemo(() => {
        if (!transactionDetails) return 0
        const usdItem = transactionDetails.portfolio.find((p) => p.symbol === "USD")
        return usdItem?.total || 0
    }, [transactionDetails])

    const metalPrices = useMemo(() => {
        if (!transactionDetails) return []
        return transactionDetails.metals_transactions
            .filter((t) => t.pricing_snapshot && t.pricing_snapshot.asset)
            .map((t) => ({
                symbol: t.pricing_snapshot!.asset,
                name: t.pricing_snapshot!.asset,
                price: t.pricing_snapshot!.total,
                timestamp: t.created_at,
            }))
    }, [transactionDetails])

    if (isLoadingClient) {
        return <LoadingState />
    }

    if (isErrorClient || !clientDetails) {
        return <ErrorState message="Error al cargar los detalles del cliente. Por favor, intenta nuevamente." />
    }

    if (clientDetails.accounts.length === 0) {
        return <EmptyAccountsState />
    }

    if (isLoadingTransaction || !accountIdFromQuery) {
        return <LoadingState />
    }

    if (isErrorTransaction || !transactionDetails) {
        return <ErrorState message="Error al cargar los detalles de la cuenta. Por favor, intenta nuevamente." />
    }

    const activeEmail = clientDetails.emails.find((e) => e.is_active)?.email || "N/A"

    return (
        <Container maxWidth="xl" disableGutters>
            <AccountHeader
                clientName={clientDetails.username}
                clientEmail={activeEmail}
                assignment={transactionDetails.assignment}
                accounts={clientDetails.accounts.map((acc) => ({
                    account_id: acc.account_id,
                    account_number: acc.account_number,
                    account_type: acc.account_type,
                }))}
                selectedAccountId={accountIdFromQuery}
                onAccountChange={setAccountId}
            />

            <PortfolioSection
                availableBalance={availableBalance}
                portfolio={transactionDetails.portfolio}
                metalPrices={metalPrices}
                currency="usd"
            />
        </Container>
    )
}

export default AdminCustomerAccountDetails
