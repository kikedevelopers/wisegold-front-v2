import { userLogout } from "@util/userLogout"
import { useEffect } from "react"

const UserExpired = () => {
    useEffect(() => {
        setTimeout(() => {
            userLogout()
        }, 1500)
    }, [])
    return (
        <></>
    )
}

export default UserExpired