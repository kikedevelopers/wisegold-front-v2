import { type Components, type Theme } from "@mui/material/styles";
import type { } from '@mui/lab/themeAugmentation';

export const tabsCustomizations: Components<Theme> = {
    MuiTabs: {
        styleOverrides: {
            root: () => ({
                minHeight: 44,
            }),
            indicator: ({ theme }) => ({
                bottom: 4,
                backgroundColor: theme.palette.brand["blue-700"],
                height: 3,
            }),
        }
    },
    MuiTab: {
        defaultProps: {
            disableRipple: true,
        },
        styleOverrides: {
            root: ({ theme }) => ({
                textTransform: "none",
                padding: 0,
                paddingLeft: theme.spacing(1),
                paddingRight: theme.spacing(1),
                minHeight: 44,
            }),
            textColorPrimary: ({ theme }) => ({
                color: theme.palette.text.secondary,
                "&.Mui-selected": {
                    color: theme.palette.brand["blue-700"],
                },
            }),
        }
    },
    MuiTabPanel: {
        styleOverrides: {
            root: ({ theme }) => ({
                padding: 0,
                paddingTop: theme.spacing(2),
            })
        }
    }
};