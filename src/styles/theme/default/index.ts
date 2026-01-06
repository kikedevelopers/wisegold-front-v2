import { createTheme } from "@mui/material";
import { buttonCustomizations } from "./custom/button";
import { cardCustomizations } from "./custom/cards";
import { linkCustomizations } from "./custom/link";
import { textFieldCustomizations } from "./custom/textField";

// 1. Extendemos la interfaz de la Paleta
declare module '@mui/material/styles' {
    interface Palette {
        brand: {
            "blue-700": string;
        };
    }
    interface PaletteOptions {
        brand?: {
            "blue-700": string;
        };
    }
}

const theme = createTheme({
    palette: {
        brand: {
            "blue-700": "#1A1D4C"
        },
        error: {
            main: "#FF0303"
        },
    },
    components: {
        ...buttonCustomizations,
        ...cardCustomizations,
        ...linkCustomizations,
        ...textFieldCustomizations
    }
})

export default theme;