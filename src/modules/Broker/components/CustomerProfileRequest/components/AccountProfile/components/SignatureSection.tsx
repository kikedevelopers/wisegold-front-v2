import { Box, Button, Checkbox, FormControlLabel, Stack, Typography } from "@mui/material"
import { Controller } from "react-hook-form"
import { SectionTitle } from "./InfoComponents"
import SignatureInput from "@/components/SignatureInput"
import { useSignature, type SignatureFormData } from "../hooks/useSignature"
import type { IpInfo } from "@/components/SignatureInput"

interface SignatureSectionProps {
    onSubmit?: (data: SignatureFormData & { ipInfo: IpInfo | null }) => void
}

export const SignatureSection = ({ onSubmit }: SignatureSectionProps) => {
    const {
        control,
        errors,
        isValid,
        isSubmitting,
        handleIpLoaded,
        handleVerifiedChange,
        handleFormSubmit,
    } = useSignature({ onSubmit })

    return (
        <Box>
            <SectionTitle>Signature</SectionTitle>
            <FormControlLabel
                control={
                    <Controller
                        name="verified"
                        control={control}
                        render={({ field }) => (
                            <Checkbox
                                {...field}
                                checked={field.value}
                                onChange={(e) => handleVerifiedChange(e.target.checked)}
                                color="primary"
                            />
                        )}
                    />
                }
                label={
                    <Typography variant="body2" color="text.secondary">
                        I have reviewed the information and verified its accuracy.
                    </Typography>
                }
                sx={{ alignSelf: "flex-start" }}
            />
            <Box
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    py: 3,
                }}
            >
                <Stack spacing={3} alignItems="center" sx={{ width: "100%", maxWidth: 500 }}>

                    <SignatureInput
                        control={control}
                        signatureFieldName="signature"
                        ipFieldName="ipAddress"
                        signatureError={errors.signature?.message}
                        ipError={errors.ipAddress?.message}
                        onIpLoaded={handleIpLoaded}
                    />

                    <Button
                        variant="contained"
                        onClick={handleFormSubmit}
                        disabled={!isValid || isSubmitting}
                        sx={{
                            mt: 3,
                            px: 3,
                            py: 1,
                            borderRadius: 2,
                            backgroundColor: "#1a1a4e",
                            color: "white",
                            fontWeight: 500,
                            textTransform: "none",
                            fontSize: "0.95rem",
                            minWidth: 200,
                            boxShadow: "none",
                            "&:hover": {
                                backgroundColor: "#2a2a6e",
                                boxShadow: "none",
                            },
                            "&:disabled": {
                                backgroundColor: "#ccc",
                                color: "#666",
                            },
                        }}
                    >
                        {isSubmitting ? "Creating..." : "Create Account Profile"}
                    </Button>
                </Stack>
            </Box>
        </Box>
    )
}
