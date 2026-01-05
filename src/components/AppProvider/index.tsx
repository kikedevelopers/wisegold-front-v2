import { CssBaseline, ThemeProvider } from "@mui/material";
import defaultTheme from "../../styles/theme/default";
import type { FC } from "react";

const AppProvider: FC<AppProviderProps> = ({ children }) => {
    return (
        <>
            <ThemeProvider theme={defaultTheme}>
                <CssBaseline />
                {children}
            </ThemeProvider>
        </>
    );
};

interface AppProviderProps {
    children?: React.ReactNode;
}

export default AppProvider;