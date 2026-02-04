import { Box, Stack, Typography } from "@mui/material"

const DocumentHeader = () => {
    return (
        <Stack alignItems="left" spacing={1}>
            <Box
                component="img"
                src="/src/assets/wisegold-logo2.svg"
                alt="WiseGold Logo"
                sx={{ width: 160 }}
            />
            <Typography variant="h6" fontSize={"1rem"} fontWeight="bold">
                Customer Account Application
            </Typography>
        </Stack>
    )
}

export default DocumentHeader
