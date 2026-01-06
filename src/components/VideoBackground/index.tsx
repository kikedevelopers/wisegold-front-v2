import { styled } from "@mui/material"
import bgAuthPage from "@asset/bg_auth_page.mp4"

const VideoStyled = styled('video')({
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    objectFit: "cover",
    zIndex: 0
})

const VideoBackground = () => {
    return (
        <VideoStyled autoPlay loop muted playsInline>
            <source src={bgAuthPage} type="video/mp4" />
        </VideoStyled>
    )
}

export default VideoBackground
