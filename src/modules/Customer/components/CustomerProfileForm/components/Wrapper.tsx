import { Card, CardContent } from "@mui/material"
import type { FC } from "react"

interface Props {
    children?: React.ReactNode
}

const Wrapper: FC<Props> = ({ children }) => {
    return (
        <>
            <Card variant="outlined" sx={{
                px: 4,
                py: 2,
                // height: "100dvh",
                maxHeight: "calc(100vh - 310px)",
                paddingY: 4,
            }} >
                <CardContent>
                    {children}
                </CardContent>
            </Card>
        </>
    )
}

export default Wrapper