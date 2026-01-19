import { CssBaseline, ThemeProvider } from "@mui/material"
import defaultTheme from "../styles/theme/default"
import type { FC, ReactNode } from "react"
import { QueryClientProvider, QueryClient } from "@tanstack/react-query"
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider"
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs"
import { SnackbarProvider } from "notistack"

import i18ncountries from 'i18n-iso-countries'
import en from 'i18n-iso-countries/langs/en.json'
i18ncountries.registerLocale(en)

const createTestQueryClient = () => new QueryClient({
    defaultOptions: {
        queries: {
            retry: false,
        },
    },
})

interface TestWrapperProps {
    children: ReactNode
}

const TestWrapper: FC<TestWrapperProps> = ({ children }) => {
    const queryClient = createTestQueryClient()

    return (
        <SnackbarProvider maxSnack={3} anchorOrigin={{ vertical: "top", horizontal: "right" }}>
            <QueryClientProvider client={queryClient}>
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <ThemeProvider theme={defaultTheme}>
                        <CssBaseline />
                        {children}
                    </ThemeProvider>
                </LocalizationProvider>
            </QueryClientProvider>
        </SnackbarProvider>
    )
}

export default TestWrapper
