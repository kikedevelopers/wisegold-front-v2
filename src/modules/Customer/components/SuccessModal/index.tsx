import { Dialog, DialogContent, IconButton, Typography, Button, Box, Stack } from "@mui/material"
import { X, Handshake } from "lucide-react"

interface SuccessModalProps {
    open: boolean
    onClose: () => void
    onContinue: () => void
    message?: string
}

export const SuccessModal = ({ open, onClose, onContinue, message }: SuccessModalProps) => {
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
                    {/* Handshake Icon in Golden Circle */}
                    <Box
                        sx={{
                            width: 100,
                            height: 100,
                            borderRadius: "50%",
                            bgcolor: "#F5E6C8",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            boxShadow: "0 4px 20px rgba(212, 175, 55, 0.3), inset 0 -4px 10px rgba(180, 140, 40, 0.2)",
                            border: "3px solid #D4AF37",
                        }}
                    >
                        <Handshake
                            size={48}
                            color="#B8860B"
                            strokeWidth={1.5}
                        />
                    </Box>

                    {/* Message Text */}
                    <Typography
                        variant="body1"
                        textAlign="center"
                        sx={{
                            color: "text.primary",
                            lineHeight: 1.8,
                            fontSize: "0.95rem",
                        }}
                    >
                        {message || "Thank you for choosing to apply for an account with Wise Gold Advisory and Wise Gold LLC. We truly appreciate your interest in our services and are pleased to inform you that we have successfully received your application along with the required documentation. Your information is currently being carefully reviewed by our verification team to ensure that everything is accurate and complete. We understand the importance of having timely access to your account, and our team is working diligently to process your application as quickly as possible. Once the review is complete and your account has been successfully activated, you will receive a notification via email or through your preferred communication channel. We kindly ask for your patience during this process and assure you that you will be updated soon. Sincerely, New Accounts Department"}
                    </Typography>

                    {/* Continue Button */}
                    <Button
                        variant="contained"
                        onClick={onContinue}
                        sx={{
                            mt: 2,
                            px: 4,
                            py: 1.2,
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
