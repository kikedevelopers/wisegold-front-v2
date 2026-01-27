import { createTheme } from "@mui/material";
import { buttonCustomizations } from "./custom/button";
import { cardCustomizations } from "./custom/cards";
import { linkCustomizations } from "./custom/link";
import { textFieldCustomizations } from "./custom/textField";
import { selectCustomizations } from "./custom/select";
import { datePickerCustomizations } from "./custom/datePicker";
import { autocompleteCustomizations } from "./custom/autocomplete";
import { radioCustomizations } from "./custom/radio";
import { tabsCustomizations } from "./custom/tabs";

// 1. Extendemos la interfaz de la Paleta
declare module '@mui/material/styles' {
    interface Palette {
        brand: {
            "blue-700": string;
            "blue-500": string;
            white: {
                "900": string;
            }
            black: {
                "700": string;
            }
        };
    }
    interface PaletteOptions {
        brand?: {
            "blue-700": string;
            "blue-500": string;
            white?: {
                "900": string;
            }
            black?: {
                "700": string;
            }
        };
    }
}

const theme = createTheme({
    palette: {
        brand: {
            "blue-700": "#1A1D4C",
            "blue-500": "#73A4ED",
            white: {
                "900": "#FDFDFF"
            },
            black: {
                "700": "#1A1B1B"
            }
        },
        error: {
            main: "#FF0303"
        },
    },
    components: {
        ...buttonCustomizations,
        ...cardCustomizations,
        ...linkCustomizations,
        ...textFieldCustomizations,
        ...selectCustomizations,
        ...datePickerCustomizations,
        ...autocompleteCustomizations,
        ...radioCustomizations,
        ...tabsCustomizations,
    }
})

export default theme;