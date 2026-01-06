import type { FC } from "react"
import { Card, CardContent, Stack, styled, type Theme } from "@mui/material"

const WIDTH = 500

const CardStyled = styled(Card)<{ theme?: Theme }>(({ theme }) => ({
    minWidth: WIDTH,
    maxWidth: WIDTH,
    padding: theme.spacing(7),
    border: "none",
    borderRadius: theme.spacing(3),
    background: "#FFFFFF",
    boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.1)",
    position: "relative",
    zIndex: 1
}))

const Wrapper: FC<WrapperProps> = ({ children }) => {
    return (
        <Stack width={"100dvw"} height={"100dvh"} justifyContent="center" alignItems="center" position="relative">
            <CardStyled variant="outlined" >
                <CardContent>
                    {children}
                </CardContent>
            </CardStyled>
        </Stack>
    )
}

interface WrapperProps {
    children?: React.ReactNode
}

export default Wrapper
