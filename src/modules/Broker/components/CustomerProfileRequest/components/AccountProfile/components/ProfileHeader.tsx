import { Stack, Button, Typography } from "@mui/material"
import { Edit3, Save, X } from "lucide-react"

interface ProfileHeaderProps {
    isEditMode: boolean
    onEditProfile: () => void
    onSaveEdit: () => void
    onCancelEdit: () => void
}

export const ProfileHeader = ({
    isEditMode,
    onEditProfile,
    onSaveEdit,
    onCancelEdit,
}: ProfileHeaderProps) => (
    <Stack direction="row" justifyContent="space-between" alignItems="center" mb={4}>
        <Typography variant="h5" fontWeight={600}>
            Customer Account Profile
        </Typography>

        {isEditMode ? (
            <Stack direction="row" spacing={1}>
                <Button
                    variant="outlined"
                    startIcon={<X size={16} />}
                    onClick={onCancelEdit}
                    sx={{
                        textTransform: "none",
                        fontSize: "0.875rem",
                        fontWeight: 500,
                        color: "text.secondary",
                        borderColor: "divider",
                    }}
                >
                    Cancel
                </Button>
                <Button
                    variant="contained"
                    startIcon={<Save size={16} />}
                    onClick={onSaveEdit}
                    sx={{
                        textTransform: "none",
                        fontSize: "0.875rem",
                        fontWeight: 500,
                        backgroundColor: "#1a1a4e",
                        boxShadow: "none",
                        "&:hover": { backgroundColor: "#2a2a6e", boxShadow: "none" },
                    }}
                >
                    Save changes
                </Button>
            </Stack>
        ) : (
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
        )}
    </Stack>
)
