import { isRouteErrorResponse, useRouteError } from "react-router";
import PageNotFound from "../PagesError/PageNotFound";
import UserExpired from "./UserExpired";

const PagesError = () => {
    const error = useRouteError();
    const isRouteError = isRouteErrorResponse(error);

    console.log(error)

    if ((isRouteError === true) && (error?.status === 404)) {
        return <PageNotFound />
    }

    if (["Token has expired"].includes((error as { msg?: string })?.msg || "")) {
        return <UserExpired />
    }

    return <>
        {error?.message || "Something went wrong"}
    </>
}

export default PagesError