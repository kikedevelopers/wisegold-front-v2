import { type Components, type Theme } from "@mui/material/styles";

export const radioCustomizations: Components<Theme> = {
    MuiRadio: {
        styleOverrides: {
            root: ({ theme }) => ({
                color: theme.palette.brand["blue-700"],
                "&.Mui-checked": {
                    color: theme.palette.brand["blue-700"],
                },
            }),
        },
    },
};