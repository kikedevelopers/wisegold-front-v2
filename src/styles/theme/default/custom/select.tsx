import { type Components, type Theme } from "@mui/material/styles";

export const selectCustomizations: Components<Theme> = {
    MuiOutlinedInput: {
        styleOverrides: {
            root: ({ theme }) => ({
                '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                    borderColor: theme.palette.brand["blue-700"],
                },
                "& .MuiOutlinedInput-notchedOutline": {
                    borderRadius: theme.spacing(1.5),
                }
            }),
        },
    },
    MuiInputLabel: {
        styleOverrides: {
            root: ({ theme }) => ({
                '&.Mui-focused': {
                    color: theme.palette.brand["blue-700"],
                },
            }),
        },
    },
};