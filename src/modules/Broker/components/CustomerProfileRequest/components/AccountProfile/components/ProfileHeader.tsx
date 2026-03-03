import { Stack, Button, Typography } from "@mui/material"
import { Edit3 } from "lucide-react"

interface ProfileHeaderProps {
    onEditProfile: () => void
}

export const ProfileHeader = ({ onEditProfile }: ProfileHeaderProps) => (
    <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        mb={4}
    >
        <Typography variant="h5" fontWeight={600}>
            Customer Account Profile
        </Typography>
        <Button
            endIcon={<Edit3 size={16} />}
            onClick={onEditProfile}
            sx={{
                textTransform: "none",
                color: "text.secondary",
                fontSize: "0.875rem",
                fontWeight: 500,
            }}
        >
            Edit profile
        </Button>
    </Stack>
)
