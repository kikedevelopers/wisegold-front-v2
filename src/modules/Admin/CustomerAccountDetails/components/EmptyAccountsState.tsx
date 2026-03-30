import { Box, Container, Alert } from "@mui/material"

export const EmptyAccountsState = () => {
    return (
        <Container maxWidth="xl">
            <Box sx={{ py: 3 }}>
                <Alert severity="warning">No se encontraron cuentas para este cliente.</Alert>
            </Box>
        </Container>
    )
}
