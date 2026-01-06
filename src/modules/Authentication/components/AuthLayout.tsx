import { Outlet } from "react-router"
import VideoBackground from "@component/VideoBackground"

const AuthLayout = () => {
    return (
        <>
            <VideoBackground />
            <Outlet />
        </>
    )
}

export default AuthLayout
