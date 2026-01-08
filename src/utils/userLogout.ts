import { removeToken } from "./token"

export const userLogout = () => {
    removeToken()
    window.location.replace("/")
}