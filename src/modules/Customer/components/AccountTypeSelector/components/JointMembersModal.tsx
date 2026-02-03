import { useState } from "react"
import {
    Box,
    Button,
    Chip,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Stack,
    TextField,
    Typography,
} from "@mui/material"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { useCustomerAcknowledgementStore } from "../../CustomerAcknowledgement/hooks/useCustomerAcknowledgement.store"

const emailSchema = z.object({
    email: z.string().email("Please enter a valid email address"),
})

type EmailFormValues = z.infer<typeof emailSchema>

interface JointMembersModalProps {
    open: boolean
    onConfirm: () => void
    onClose: () => void
}

const JointMembersModal = ({ open, onConfirm, onClose }: JointMembersModalProps) => {
    const [listError, setListError] = useState<string | null>(null)

    const {
        joint_members_emails,
        addJointMemberEmail,
        removeJointMemberEmail,
    } = useCustomerAcknowledgementStore()

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
        setError,
        clearErrors,
    } = useForm<EmailFormValues>({
        resolver: zodResolver(emailSchema),
        defaultValues: {
            email: "",
        },
    })

    const handleAddEmail = (data: EmailFormValues) => {
        const emailLower = data.email.toLowerCase().trim()

        if (joint_members_emails.includes(emailLower)) {
            setError("email", { message: "This email has already been added" })
            return
        }

        addJointMemberEmail(emailLower)
        reset()
        setListError(null)
        clearErrors()
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            e.preventDefault()

            const inputValue = (e.target as HTMLInputElement).value.trim()

            if (inputValue === "") {
                if (joint_members_emails.length > 0) {
                    onConfirm()
                } else {
                    setListError("Please add at least one member email to continue")
                }
                return
            }

            handleSubmit(handleAddEmail)()
        }
    }

    const handleRemoveEmail = (email: string) => {
        removeJointMemberEmail(email)
    }

    const handleConfirmClick = () => {
        if (joint_members_emails.length === 0) {
            setListError("Please add at least one member email to continue")
            return
        }
        onConfirm()
    }

    return (
        <Dialog
            open={open}
            maxWidth="sm"
            fullWidth
            onClose={onClose}
        >
            <DialogTitle>Joint Account Members</DialogTitle>
            <DialogContent>
                <Stack spacing={3} sx={{ mt: 1 }}>
                    <Typography variant="body2" color="text.secondary">
                        Please add the email addresses of all joint account members.
                        At least one member email is required to proceed.
                    </Typography>

                    <TextField
                        {...register("email")}
                        label="Member Email"
                        placeholder="Enter email and press Enter"
                        fullWidth
                        error={!!errors.email || !!listError}
                        helperText={errors.email?.message || listError}
                        onKeyDown={handleKeyDown}
                        autoFocus
                    />

                    {joint_members_emails.length > 0 && (
                        <Box>
                            <Typography variant="caption" color="text.secondary" sx={{ mb: 1, display: "block" }}>
                                Added members ({joint_members_emails.length}):
                            </Typography>
                            <Stack direction="row" flexWrap="wrap" gap={1}>
                                {joint_members_emails.map((email) => (
                                    <Chip
                                        key={email}
                                        label={email}
                                        onDelete={() => handleRemoveEmail(email)}
                                        color="primary"
                                        variant="outlined"
                                    />
                                ))}
                            </Stack>
                        </Box>
                    )}
                </Stack>
            </DialogContent>
            <DialogActions sx={{ px: 3, pb: 2 }}>
                <Button
                    variant="contained"
                    onClick={handleConfirmClick}
                    disabled={joint_members_emails.length === 0}
                >
                    Continue
                </Button>
            </DialogActions>
        </Dialog>
    )
}

export default JointMembersModal
