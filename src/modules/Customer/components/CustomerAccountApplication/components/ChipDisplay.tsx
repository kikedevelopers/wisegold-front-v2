import { Chip, Stack } from "@mui/material"

interface ChipDisplayProps {
    values: string[]
}

const ChipDisplay = ({ values }: ChipDisplayProps) => {
    if (values.length === 0) return null

    return (
        <Stack direction="row" flexWrap="wrap" gap={0.5}>
            {values.map((value, index) => (
                <Chip
                    key={index}
                    label={value}
                    size="small"
                    variant="outlined"
                    sx={{
                        fontSize: "0.75rem",
                        borderColor: "blue-700",
                        color: "blue-700",
                    }}
                />
            ))}
        </Stack>
    )
}

export default ChipDisplay
