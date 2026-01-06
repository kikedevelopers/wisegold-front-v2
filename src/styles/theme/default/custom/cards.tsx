import { type Components, type Theme } from "@mui/material/styles";

export const cardCustomizations: Components<Theme> = {
    MuiCardContent: {
        styleOverrides: {
            root: {
                padding: "0px !important",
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