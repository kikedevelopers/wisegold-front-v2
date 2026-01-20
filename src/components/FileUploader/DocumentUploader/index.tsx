import { type FC } from "react"
import { Box, IconButton, Stack, Typography } from "@mui/material"
import { QRCodeSVG } from "qrcode.react"
import { X as CloseIcon } from "lucide-react"
import { useFileUploader } from "../hooks/useFileUploader"
import type { FileUploadResult } from "../types"
import { DEFAULT_IMAGE_ACCEPT, DEFAULT_MAX_SIZE_KB } from "../types"

interface DocumentUploaderProps {
    label?: string
    description?: string
    qrUrl?: string
    showQR?: boolean
    accept?: string[]
    maxSizeKB?: number
    maxFiles?: number
    onChange?: (result: FileUploadResult) => void
    onRemove?: () => void
    onError?: (error: string) => void
    error?: boolean
    helperText?: string
    height?: number | string
    disabled?: boolean
}

const DocumentUploader: FC<DocumentUploaderProps> = ({
    label = "Upload Document",
    description = "Click and select an image or scan the code QR to upload from your mobile phone",
    qrUrl = "https://example.com/upload",
    showQR = true,
    accept = DEFAULT_IMAGE_ACCEPT,
    maxSizeKB = DEFAULT_MAX_SIZE_KB,
    maxFiles = 1,
    onChange,
    onRemove,
    onError,
    error = false,
    helperText,
    height = 200,
    disabled = false,
}) => {
    const {
        sources,
        inputRef,
        handleClick,
        handleFileChange,
        removeFile,
        isLoading,
        error: uploadError,
    } = useFileUploader({
        maxFiles,
        maxSizeKB,
        accept,
        onChange,
        onError,
    })

    const hasFile = sources.length > 0
    const currentSource = sources[0]
    const displayError = error || !!uploadError
    const displayHelperText = helperText || uploadError

    const acceptString = accept.join(",")

    return (
        <Stack spacing={1}>
            {label && (
                <Typography variant="body2" fontWeight={500}>
                    {label}
                </Typography>
            )}
            <Box
                onClick={disabled || hasFile ? undefined : handleClick}
                sx={(theme) => ({
                    width: "100%",
                    minWidth: 380,
                    height,
                    border: "2px dashed",
                    borderColor: displayError ? "error.main" : "divider",
                    borderRadius: 2,
                    cursor: disabled ? "not-allowed" : hasFile ? "default" : "pointer",
                    overflow: "hidden",
                    position: "relative",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: disabled ? "action.disabledBackground" : "background.paper",
                    transition: "border-color 0.2s, background-color 0.2s",
                    "&:hover": disabled || hasFile
                        ? {}
                        : {
                            borderColor: displayError ? "error.main" : theme.palette.brand?.["blue-700"] || theme.palette.primary.main,
                            backgroundColor: "action.hover",
                        },
                })}
            >
                <input
                    ref={inputRef}
                    type="file"
                    accept={acceptString}
                    onChange={handleFileChange}
                    style={{ display: "none" }}
                    disabled={disabled}
                />

                {isLoading ? (
                    <Typography variant="body2" color="text.secondary">
                        Loading...
                    </Typography>
                ) : hasFile && currentSource ? (
                    <Box
                        sx={{
                            width: "100%",
                            height: "100%",
                            position: "relative",
                        }}
                    >
                        <Box
                            component="img"
                            src={currentSource.preview}
                            alt={currentSource.name}
                            sx={{
                                width: "100%",
                                height: "100%",
                                objectFit: "contain",
                            }}
                        />
                        <IconButton
                            size="small"
                            onClick={(e) => {
                                e.stopPropagation()
                                removeFile(0)
                                onRemove?.()
                            }}
                            sx={{
                                position: "absolute",
                                top: 4,
                                right: 4,
                                backgroundColor: "rgba(0, 0, 0, 0.6)",
                                color: "white",
                                "&:hover": {
                                    backgroundColor: "rgba(0, 0, 0, 0.8)",
                                },
                            }}
                        >
                            <CloseIcon size={16} />
                        </IconButton>
                    </Box>
                ) : (
                    <Stack
                        direction="row"
                        spacing={2}
                        alignItems="flex-start"
                        sx={{ p: 2 }}
                    >
                        {showQR && (
                            <Box
                                sx={{
                                    flexShrink: 0,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                }}
                            >
                                <QRCodeSVG value={qrUrl} size={100} />
                            </Box>
                        )}
                        <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{
                                textAlign: showQR ? "left" : "center",
                                flex: 1,
                            }}
                        >
                            {description}
                        </Typography>
                    </Stack>
                )}
            </Box>
            {displayHelperText && (
                <Typography
                    variant="caption"
                    color={displayError ? "error" : "text.secondary"}
                >
                    {displayHelperText}
                </Typography>
            )}
        </Stack>
    )
}

export default DocumentUploader
