import { type FC, type ReactNode } from "react"
import { Typography } from "@mui/material"

interface SectionTitleProps {
    children: ReactNode
}

export const SectionTitle: FC<SectionTitleProps> = ({ children }) => (
    <Typography
        variant="subtitle2"
        fontWeight={600}
        fontSize="0.75rem"
        color="text.primary"
        sx={{ textTransform: "uppercase", letterSpacing: "0.025em" }}
    >
        {children}
    </Typography>
)
