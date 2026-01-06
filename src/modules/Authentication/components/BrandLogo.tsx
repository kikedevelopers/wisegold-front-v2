import { Box, Stack } from "@mui/material";
import wisegoldLogo from "@asset/wisegold-logo.svg"

const BrandLogo = () => {
    return (
        <>
            <Stack justifyContent={"center"} alignItems={"center"} >
                <Box width={142} >
                    <img src={wisegoldLogo} alt="company-logo" />
                </Box>
            </Stack>
        </>
    )
}

export default BrandLogo
