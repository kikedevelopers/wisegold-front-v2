
import { styled } from "@mui/material/styles"
import { Chip, type ChipProps } from "@mui/material"

export const RadioChip = styled(Chip, {
    shouldForwardProp: (prop) => (prop !== 'selected')
})<ChipProps & { selected?: boolean }>(({ theme, selected }) => ({
    transition: "all 0.2s ease-in-out",
    height: 30,
    maxHeight: 'none',
    width: "fit-content",
    cursor: 'pointer',
    paddingRight: 0,
    paddingLeft: 0,
    border: `1px solid ${theme.palette.brand["blue-700"]}`,
    backgroundColor: "transparent",
    borderRadius: theme.spacing(2.5),
    ...(selected && {
        background: theme.palette.brand["blue-700"],
        transform: "scale(1.08)",
        boxShadow: theme.shadows[1],
        "&:hover": {
            backgroundColor: theme.palette.brand["blue-700"],
        }
    }),
    '& .MuiChip-label': {
        color: theme.palette.brand["blue-700"],
        fontSize: ".8rem",
        userSelect: 'none',
        ...(selected && {
            color: "#FFFFFF",
        }),
    }
}))