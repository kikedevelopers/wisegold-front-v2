import { Stack, Typography } from "@mui/material"

interface Props {
    label?: string;
    description?: string;
}

const Subtitle = ({ label = "", description = "" }: Props) => {
    return (
        <Stack sx={{
            "& p": {
                lineHeight: 1.8,
            }
        }} >
            <Typography variant="body2" fontWeight={"bold"} >
                {label}
            </Typography>
            <Typography variant="body2" color={"text.secondary"} >
                {description}
            </Typography>
        </Stack>
    )
}

export default Subtitle