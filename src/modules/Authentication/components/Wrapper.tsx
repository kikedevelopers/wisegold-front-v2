import type { FC } from "react"
import { Card, CardContent, Stack, styled, type Theme } from "@mui/material"
import bgAuthPage from "@asset/bg_auth_page.mp4"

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

const VideoBackground = styled('video')({
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    objectFit: "cover",
    zIndex: 0
})

const Wrapper: FC<WrapperProps> = ({ children }) => {
    return (
        <>
            <VideoBackground autoPlay loop muted playsInline>
                <source src={bgAuthPage} type="video/mp4" />
            </VideoBackground>
            <Stack width={"100dvw"} height={"100dvh"} justifyContent="center" alignItems="center" position="relative">
                <CardStyled variant="outlined" >
                    <CardContent>
                        {children}
                    </CardContent>
                </CardStyled>
            </Stack>
        </>
    )
}

interface WrapperProps {
    children?: React.ReactNode
}

export default Wrapper
