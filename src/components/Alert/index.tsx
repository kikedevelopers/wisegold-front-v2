import { AlertTitle, Fade, Alert as MuiAlert, type AlertProps } from "@mui/material"
import type { FC } from "react"

const severityTitles: Record<string, string> = {
    error: "Warning",
    warning: "Warning",
    info: "Info",
    success: "Success",
}

const Alert: FC<AlertProps> = ({ severity = "info", children, ...rest }) => {
    return (
        <>
            <Fade in={true}>
                <MuiAlert {...rest} severity={severity}>
                    <AlertTitle>{severityTitles[severity]}</AlertTitle>
                    {children}
                </MuiAlert>
            </Fade>
        </>
    )
}

export default Alert