import { type Components, type Theme } from "@mui/material/styles";

export const linkCustomizations: Components<Theme> = {
    MuiLink: {
        styleOverrides: {
            root: ({ theme }) => ({
                textTransform: "none",
                fontSize: "0.75rem",
                color: theme.palette.brand["blue-700"],
                cursor: "pointer"
            }),
        },
    },
};