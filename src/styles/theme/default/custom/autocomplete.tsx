import { type Components, type Theme } from "@mui/material/styles";

export const autocompleteCustomizations: Components<Theme> = {
    MuiAutocomplete: {
        styleOverrides: {
            popper: ({ theme }) => ({
                "& .MuiAutocomplete-option": {
                    cursor: "pointer",
                    paddingRight: theme.spacing(2),
                    paddingLeft: theme.spacing(2),
                    display: "flex",
                    alignItems: "center",
                },
                "& .MuiAutocomplete-option.Mui-focused": {
                    backgroundColor: theme.palette.action.hover,
                },
            }),
        },
    },
};