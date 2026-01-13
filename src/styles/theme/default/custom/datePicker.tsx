import { type Components, type Theme } from "@mui/material/styles";
import type { } from '@mui/x-date-pickers/themeAugmentation';

export const datePickerCustomizations: Components<Theme> = {
    MuiDatePicker: {
        defaultProps: {
            sx: {
                '& .MuiPickersOutlinedInput-root': {
                    '&.Mui-focused fieldset': {
                        borderColor: ({ palette }) => `${palette.brand["blue-700"]} !important`,
                    },
                },
                '& .MuiInputLabel-root': {
                    '&.Mui-focused': {
                        color: ({ palette }) => palette.brand["blue-700"],
                    },
                },
                "& .MuiPickersOutlinedInput-notchedOutline": {
                    borderRadius: ({ spacing }) => spacing(1.5),
                }
            }
        }
    },

    MuiPickersSlideTransition: {
        styleOverrides: {
            root: ({ theme }) => ({
                '& .MuiPickersDay-root.Mui-selected': {
                    backgroundColor: `${theme.palette.brand["blue-700"]} !important`,
                }
            })
        },
    },
    MuiPickersFadeTransitionGroup: {
        styleOverrides: {
            root: ({ theme }) => ({
                '& .MuiYearCalendar-button.Mui-selected': {
                    backgroundColor: `${theme.palette.brand["blue-700"]} !important`,
                }
            })
        }
    },
};
