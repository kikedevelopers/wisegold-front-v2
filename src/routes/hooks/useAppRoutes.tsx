import { useMemo } from "react"
import { createBrowserRouter } from "react-router"
import SignIn from "@module/Authentication/SignIn"
import SignUp from "@module/Authentication/SignUp"
import ForgotPassword from "@module/Authentication/ForgotPassword"
import AuthLayout from "@module/Authentication/components/AuthLayout"
import { SIGNIN_PATH, SIGNUP_PATH, FORGOT_PASSWORD_PATH } from "../constants"
import { loaderGetBrokerCodeBySubDomain } from "../loaders/brokerLoader"
import PageNotFound from "@component/PagesError/PageNotFound"
import { getToken } from "@util/token"
import { isValidJWTFormat } from "@/utils/validation"
import AppLayout from "@module/AppLayout"
import { loaderGetAuthenticatedUser } from "../loaders/getAuthenticatedUser"
import PagesError from "@component/PagesError"
import Home from "@module/Home"
import Rates from "@module/Rates"
import AccountProfile from "@module/Broker/components/CustomerProfileRequest/components/AccountProfile"
import CreateAccount from "@module/Customer/CreateAccount"
import CustomerList from "@/modules/pages/CustomerList"
import CustomerAccountDetails from "@/modules/pages/CustomerAccountDetails"

type BrowserRouter = Parameters<typeof createBrowserRouter>

export const useAppRoutes = () => {

    const access_token = getToken()

    const protected_routes: BrowserRouter[0] = useMemo(() => [
        {
            element: <AppLayout />,
            loader: async () => {
                const user_data = await loaderGetAuthenticatedUser()
                return {
                    user_data,
                }
            },
            errorElement: <PagesError />,
            children: [
                {
                    path: "/",
                    index: true,
                    element: <Home />
                },
                {
                    path: "/create-account",
                    element: <CreateAccount />
                },
                {
                    path: "/customers",
                    element: <CustomerList />
                },
                {
                    path: "/rates",
                    element: <Rates />
                },
                {
                    path: "/customers/:accountId",
                    element: <AccountProfile />
                },
                {
                    path: "/holdig/details/:customer_id",
                    element: <CustomerAccountDetails />
                }
            ]
        }
    ], [])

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
        if (isValidJWTFormat(access_token || "") === true) {
            return protected_routes
        }
        return public_routes
    }, [public_routes, protected_routes, access_token])

    return {
        routes
    }
}