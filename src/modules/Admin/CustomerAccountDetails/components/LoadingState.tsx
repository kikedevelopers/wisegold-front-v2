import { Box, Container, CircularProgress } from "@mui/material"

export const LoadingState = () => {
    return (
        <Container maxWidth="xl">
            <Box display="flex" justifyContent="center" alignItems="center" py={8}>
                <CircularProgress />
            </Box>
        </Container>
    )
}
