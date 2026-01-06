import { useMemo } from "react"
import { createBrowserRouter } from "react-router"
import SignIn from "@module/Authentication/SignIn"

type BrowserRouter = Parameters<typeof createBrowserRouter>

export const useAppRoutes = () => {

    // const protected_routes: BrowserRouter[0] = []

    const public_routes: BrowserRouter[0] = useMemo(() => [
        {
            path: "/",
            index: true,
            element: <SignIn />
        },
        {
            path: "/signin",
            element: <SignIn />
        }
    ], [])


    const routes = useMemo(() => {
        return public_routes
    }, [public_routes])

    return {
        routes
    }
}