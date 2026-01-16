import { Stack, Typography } from "@mui/material"

interface Props {
    label?: string;
    description?: string;
}

const Subtitle = ({ label = "", description = "" }: Props) => {
    return (
        <Stack sx={{
            "& p": {
                lineHeight: 1.5,
            }
        }} >
            <Typography variant="body2" fontWeight={"bold"} mb={1} >
                {label}
            </Typography>
            <Typography variant="body2" color={"text.secondary"} sx={{ lineHeight: `1.4 !important` }} >
                {description}
            </Typography>
        </Stack>
    )
}

export default Subtitle