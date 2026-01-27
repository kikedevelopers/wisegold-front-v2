import { type Components, type Theme } from "@mui/material/styles";

declare module '@mui/material/Button' {
    interface ButtonPropsVariantOverrides {
        authPrimary: true;
    }
}

export const buttonCustomizations: Components<Theme> = {
    MuiButton: {
        defaultProps: {
            disableElevation: true,
        },
        styleOverrides: {
            root: ({ theme }) => ({
                textTransform: "none",
                fontWeight: 600,
                borderRadius: theme.spacing(1.5),
            }),
            colorPrimary: ({ theme }) => ({
                color: theme.palette.brand["blue-700"],
            }),
            outlinedPrimary: ({ theme }) => ({
                color: theme.palette.brand["blue-700"],
            }),
            outlined: ({ theme }) => ({
                borderWidth: 1,
                borderStyle: "solid",
                borderColor: theme.palette.brand["blue-700"],
            }),
        },
        variants: [
            {
                props: {
                    variant: "contained",
                },
                style: ({ theme }) => ({
                    backgroundColor: theme.palette.brand["blue-700"],
                })
            },
            {
                props: {
                    variant: "text",
                },
                style: ({ theme }) => ({
                    color: theme.palette.brand["blue-700"],
                })
            },
            {
                props: {
                    variant: "authPrimary",
                },
                style: ({ theme }) => ({
                    paddingTop: theme.spacing(1),
                    paddingBottom: theme.spacing(1),
                    backgroundColor: theme.palette.brand["blue-700"],
                    color: theme.palette.common.white,
                    borderRadius: theme.spacing(12.5),
                })
            },
            {
                props: {
                    loading: true,
                },
                style: ({ theme }) => ({
                    backgroundColor: "transparent",
                    borderWidth: 1,
                    borderStyle: "solid",
                    borderColor: theme.palette.brand["blue-700"],
                    "& .MuiButton-loadingIndicator": {
                        color: theme.palette.brand["blue-700"],
                    }
                })
            },
        ]
    },
};