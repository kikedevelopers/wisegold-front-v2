import { createTheme } from "@mui/material";
import { buttonCustomizations } from "./custom/button";
import { cardCustomizations } from "./custom/cards";
import { linkCustomizations } from "./custom/link";
import { textFieldCustomizations } from "./custom/textField";
import { selectCustomizations } from "./custom/select";
import { datePickerCustomizations } from "./custom/datePicker";
import { autocompleteCustomizations } from "./custom/autocomplete";
import { radioCustomizations } from "./custom/radio";

// 1. Extendemos la interfaz de la Paleta
declare module '@mui/material/styles' {
    interface Palette {
        brand: {
            "blue-700": string;
            "blue-500": string;
            whithe: {
                "900": string;
            }
        };
    }
    interface PaletteOptions {
        brand?: {
            "blue-700": string;
            "blue-500": string;
            whithe?: {
                "900": string;
            }
        };
    }
}

const theme = createTheme({
    palette: {
        brand: {
            "blue-700": "#1A1D4C",
            "blue-500": "#73A4ED",
            whithe: {
                "900": "#FDFDFF"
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
        ...radioCustomizations
    }
})

export default theme;