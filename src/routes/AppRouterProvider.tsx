import { createBrowserRouter } from "react-router"
import { RouterProvider } from "react-router/dom"
import { useAppRoutes } from "./hooks/useAppRoutes"

const AppRouterProvider = () => {
    const { routes } = useAppRoutes()
    const router = createBrowserRouter(routes)
    return (
        <>
            <RouterProvider router={router} />
        </>
    )
}

export default AppRouterProvider