import { Dialog, DialogContent, IconButton, Typography, Button, Stack } from "@mui/material"
import { X } from "lucide-react"
import handshakeIcon from "@/assets/handshake.svg"

interface SuccessModalProps {
    open: boolean
    onClose: () => void
    onContinue: () => void
    message?: string
}

export const SuccessModal = ({ open, onClose, onContinue }: SuccessModalProps) => {
    return (
        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="sm"
            fullWidth
            PaperProps={{
                sx: {
                    borderRadius: 3,
                    bgcolor: "#F5F7FA",
                    position: "relative",
                },
            }}
        >
            <IconButton
                onClick={onClose}
                sx={{
                    position: "absolute",
                    top: 12,
                    right: 12,
                    color: "text.secondary",
                    "&:hover": {
                        color: "text.primary",
                    },
                }}
            >
                <X size={20} />
            </IconButton>

            <DialogContent sx={{ p: 4, pt: 6 }}>
                <Stack alignItems="center" spacing={3}>
                    {/* Handshake Icon */}
                    <img
                        src={handshakeIcon}
                        alt="Handshake"
                        style={{
                            width: "200px",
                            height: "200px",
                        }}
                    />

                    {/* Message Text */}
                    <Typography
                        variant="body1"
                        textAlign="justify"
                        sx={{
                            color: "text.primary",
                            lineHeight: 1.5,
                            fontSize: "0.8rem",
                        }}
                    >
                        Thank you for choosing to apply for an account with Wise Gold Advisory and Wise Gold LLC. We truly appreciate your interest in our services and are pleased to inform you that we have successfully received your application along with the required documentation. Your information is currently being carefully reviewed by our verification team to ensure that everything is accurate and complete. We understand the importance of having timely access to your account, and our team is working diligently to process your application as quickly as possible. Once the review is complete and your account has been successfully activated, you will receive a notification via email or through your preferred communication channel. We kindly ask for your patience during this process and assure you that you will be updated soon. Sincerely, New Accounts Department
                    </Typography>

                    {/* Continue Button */}
                    <Button
                        variant="contained"
                        onClick={onContinue}
                        sx={{
                            mt: 2,
                            borderRadius: 2,
                            textTransform: "none",
                            fontSize: "0.95rem",
                            fontWeight: 500,
                            bgcolor: "#1a1f4d",
                            "&:hover": {
                                bgcolor: "#2a2f6d",
                            },
                        }}
                    >
                        Continue to dashboard
                    </Button>
                </Stack>
            </DialogContent>
        </Dialog>
    )
}

export default SuccessModal
