import { Box, Container, Alert } from "@mui/material"

interface ErrorStateProps {
    message: string
}

export const ErrorState = ({ message }: ErrorStateProps) => {
    return (
        <Container maxWidth="xl">
            <Box sx={{ py: 3 }}>
                <Alert severity="error">{message}</Alert>
            </Box>
        </Container>
    )
}
