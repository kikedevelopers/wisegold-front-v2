import { type Components, type Theme } from "@mui/material/styles";

export const cardCustomizations: Components<Theme> = {
    MuiCard: {
        styleOverrides: {
            root: ({ theme }) => ({
                borderRadius: theme.spacing(1.5),
            }),
        },
    },
    MuiCardContent: {
        styleOverrides: {
            root: {
                padding: "12px !important",
            },
        },
    },
    MuiCardHeader: {
        styleOverrides: {
            root: {
                padding: 0,
            },
        },
    },
    MuiCardActions: {
        styleOverrides: {
            root: {
                padding: 0,
            },
        },
    },
};