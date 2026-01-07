import { Box, Link, Stack } from "@mui/material"
import { ServerCrashIcon } from "lucide-react"
import { type FC } from "react"

const PageNotFound: FC<PageNotFoundProps> = ({ goHome = true }) => {
    return (
        <Stack height="100vh" width="100vw" alignItems="center" justifyContent="center" >
            <Stack alignItems="center" justifyContent="center" sx={{
                color: ({ palette }) => palette.brand["blue-700"],
                fontFamily: "Roboto",
                "& svg": {
                    width: 100,
                    height: 100,
                    marginBottom: "1rem",
                },
                "& .error_code": {
                    fontSize: "3rem",
                    fontWeight: "900",
                    lineHeight: "1.2",
                },
                "& .error_message": {
                    fontSize: "1.3rem",
                    lineHeight: "1.2",
                },
                "& a": {
                    color: ({ palette }) => palette.brand["blue-700"],
                    textDecoration: "underline",
                }

            }} >
                <ServerCrashIcon />
                <Box className="error_code" >
                    404
                </Box>
                <Box className="error_message" >
                    The requested URL was not found on this server.
                </Box>
                {goHome && (
                    <Box mt={2} >
                        <Link href="/">
                            Go to home
                        </Link>
                    </Box>
                )}
            </Stack>
        </Stack>
    )
}

interface PageNotFoundProps {
    goHome?: boolean
}

export default PageNotFound
