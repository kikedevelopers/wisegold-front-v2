import { Box, Container, Typography } from "@mui/material"
import { useCustomerAccountDetails } from "./hooks/useCustomerAccountDetails"
import { LoadingState } from "./components/LoadingState"
import { ErrorState } from "./components/ErrorState"
import { EmptyAccountsState } from "./components/EmptyAccountsState"
import { AccountHeader } from "./components/AccountHeader"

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

            <Box sx={{ py: 3, px: 2 }}>
                <Box sx={{ mt: 3 }}>
                    <Typography variant="h6" gutterBottom>
                        Información de Contacto
                    </Typography>
                    <Typography variant="body1">
                        <strong>Dirección:</strong> {clientDetails.contact_information.address1}{" "}
                        {clientDetails.contact_information.address2}
                    </Typography>
                    <Typography variant="body1">
                        <strong>Ciudad:</strong> {clientDetails.contact_information.city},{" "}
                        {clientDetails.contact_information.state}
                    </Typography>
                    <Typography variant="body1">
                        <strong>Código Postal:</strong> {clientDetails.contact_information.zipcode}
                    </Typography>
                </Box>

                <Box sx={{ mt: 3 }}>
                    <Typography variant="h6" gutterBottom>
                        Detalles de la Cuenta
                    </Typography>
                    <Typography variant="body1">
                        <strong>Número de Cuenta:</strong> {transactionDetails.account_number}
                    </Typography>
                    <Typography variant="body1">
                        <strong>Tipo de Cuenta:</strong> {transactionDetails.account_type}
                    </Typography>
                </Box>

                <Box sx={{ mt: 3 }}>
                    <Typography variant="h6" gutterBottom>
                        Holdings de Metales
                    </Typography>
                    {clientDetails.accounts
                        .find((acc) => acc.account_id === accountIdFromQuery)
                        ?.metal_holdings.map((holding) => (
                            <Typography key={holding.symbol} variant="body1">
                                <strong>{holding.symbol}:</strong> {holding.total_ounces} oz
                            </Typography>
                        ))}
                </Box>
            </Box>
        </Container>
    )
}

export default AdminCustomerAccountDetails
