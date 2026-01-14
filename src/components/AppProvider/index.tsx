import { CssBaseline, ThemeProvider } from "@mui/material";
import defaultTheme from "../../styles/theme/default";
import type { FC } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import queryClient from "@/api/queryClient";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { SnackbarProvider } from "notistack";

import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";
import "@fontsource/roboto/900.css";

import i18ncountries from 'i18n-iso-countries';
import en from 'i18n-iso-countries/langs/en.json';
i18ncountries.registerLocale(en);

const AppProvider: FC<AppProviderProps> = ({ children }) => {
    return (
        <>
            <SnackbarProvider maxSnack={3} anchorOrigin={{ vertical: "top", horizontal: "right" }} >
                <QueryClientProvider client={queryClient}>
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <ThemeProvider theme={defaultTheme}>
                            <CssBaseline />
                            {children}
                        </ThemeProvider>
                    </LocalizationProvider>
                    <ReactQueryDevtools initialIsOpen={false} />
                </QueryClientProvider>
            </SnackbarProvider>
        </>
    );
};

interface AppProviderProps {
    children?: React.ReactNode;
}

export default AppProvider;