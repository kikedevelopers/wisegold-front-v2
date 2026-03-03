import { Stack, TextField, Box, IconButton, Paper } from "@mui/material"
import {
    Bold,
    Italic,
    Underline,
    List,
    ListOrdered,
} from "lucide-react"

interface SpecialInstructionsSectionProps {
    instructions: string
    onInstructionsChange: (value: string) => void
}

export const SpecialInstructionsSection = ({
    instructions,
    onInstructionsChange,
}: SpecialInstructionsSectionProps) => (
    <Stack spacing={1.5}>
        <Paper
            variant="outlined"
            sx={{
                borderRadius: 1.5,
                overflow: "hidden",
            }}
        >
            <Box
                sx={{
                    display: "flex",
                    gap: 0.5,
                    px: 1.5,
                    py: 1,
                    borderBottom: "1px solid",
                    borderColor: "divider",
                    bgcolor: "background.paper",
                }}
            >
                <IconButton size="small" sx={{ color: "text.secondary" }}>
                    <Bold size={16} />
                </IconButton>
                <IconButton size="small" sx={{ color: "text.secondary" }}>
                    <Italic size={16} />
                </IconButton>
                <IconButton size="small" sx={{ color: "text.secondary" }}>
                    <Underline size={16} />
                </IconButton>
                <IconButton size="small" sx={{ color: "text.secondary" }}>
                    <List size={16} />
                </IconButton>
                <IconButton size="small" sx={{ color: "text.secondary" }}>
                    <ListOrdered size={16} />
                </IconButton>
            </Box>
            <TextField
                placeholder="Special Instructions"
                value={instructions}
                onChange={(e) => onInstructionsChange(e.target.value)}
                multiline
                rows={4}
                fullWidth
                variant="standard"
                InputProps={{
                    disableUnderline: true,
                }}
                sx={{
                    px: 1.5,
                    py: 1,
                    "& .MuiInputBase-root": {
                        alignItems: "flex-start",
                    },
                }}
            />
        </Paper>
    </Stack>
)
