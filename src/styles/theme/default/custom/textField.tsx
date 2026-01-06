import { type Components, type Theme } from "@mui/material/styles";

export const textFieldCustomizations: Components<Theme> = {
    MuiTextField: {
        styleOverrides: {
            root: ({ theme }) => ({
                '& .MuiOutlinedInput-root': {
                    '&.Mui-focused fieldset': {
                        borderColor: theme.palette.brand["blue-700"],
                    },
                },
                '& .MuiInputLabel-root': {
                    '&.Mui-focused': {
                        color: theme.palette.brand["blue-700"],
                    },
                },
                "& .MuiOutlinedInput-notchedOutline": {
                    borderRadius: theme.spacing(1.5),
                }
            }),
        },
    },
};