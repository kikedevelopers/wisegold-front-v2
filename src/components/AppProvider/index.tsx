import { CssBaseline, ThemeProvider } from "@mui/material";
import defaultTheme from "../../styles/theme/default";
import type { FC } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import queryClient from "@/api/queryClient";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";
import "@fontsource/roboto/900.css";

const AppProvider: FC<AppProviderProps> = ({ children }) => {
    return (
        <>
            <QueryClientProvider client={queryClient}>
                <ThemeProvider theme={defaultTheme}>
                    <CssBaseline />
                    {children}
                </ThemeProvider>
                <ReactQueryDevtools initialIsOpen={false} />
            </QueryClientProvider>
        </>
    );
};

interface AppProviderProps {
    children?: React.ReactNode;
}

export default AppProvider;