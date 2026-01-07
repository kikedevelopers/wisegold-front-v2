import { useMemo } from "react"
import { createBrowserRouter } from "react-router"
import SignIn from "@module/Authentication/SignIn"
import SignUp from "@module/Authentication/SignUp"
import ForgotPassword from "@module/Authentication/ForgotPassword"
import AuthLayout from "@module/Authentication/components/AuthLayout"
import { SIGNIN_PATH, SIGNUP_PATH, FORGOT_PASSWORD_PATH } from "../constants"
import { loaderGetBrokerCodeBySubDomain } from "../loaders/brokerLoader"
import PageNotFound from "@component/PagesError/PageNotFound"

type BrowserRouter = Parameters<typeof createBrowserRouter>

export const useAppRoutes = () => {

    // const protected_routes: BrowserRouter[0] = []

    const public_routes: BrowserRouter[0] = useMemo(() => [
        {
            element: <AuthLayout />,
            loader: async () => {
                const brokerCode = await loaderGetBrokerCodeBySubDomain()
                return {
                    brokerCode
                }
            },
            errorElement: <PageNotFound goHome={false} />,
            children: [
                {
                    path: SIGNIN_PATH,
                    index: true,
                    element: <SignIn />
                },
                {
                    path: SIGNUP_PATH,
                    element: <SignUp />
                },
                {
                    path: FORGOT_PASSWORD_PATH,
                    element: <ForgotPassword />
                }
            ]
        }
    ], [])


    const routes = useMemo(() => {
        return public_routes
    }, [public_routes])

    return {
        routes
    }
}