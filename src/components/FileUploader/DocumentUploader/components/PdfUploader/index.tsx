import { type FC } from "react"
import { Box, IconButton, Stack, Typography } from "@mui/material"
import { Upload as UploadIcon, X as CloseIcon, PaperclipIcon } from "lucide-react"
import { useFileUploader } from "../../../hooks/useFileUploader"
import type { FileUploadResult } from "../../../types"
import { DEFAULT_PDF_ACCEPT } from "../../../types"

const DEFAULT_PDF_MAX_SIZE_KB = 12288 // 12MB in KB

interface PdfUploaderProps {
    label?: string
    description?: string
    accept?: string[]
    maxSizeKB?: number
    onChange?: (result: FileUploadResult) => void
    onRemove?: () => void
    onError?: (error: string) => void
    error?: boolean
    helperText?: string
    size?: number
    disabled?: boolean
}

const PdfUploader: FC<PdfUploaderProps> = ({
    label = "PDF File",
    description = "Click and select a PDF file",
    accept = DEFAULT_PDF_ACCEPT,
    maxSizeKB = DEFAULT_PDF_MAX_SIZE_KB,
    onChange,
    onRemove,
    onError,
    error = false,
    helperText,
    size = 230,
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
        maxFiles: 1,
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

            <Box
                onClick={disabled || hasFile ? undefined : handleClick}
                sx={(theme) => ({
                    width: size,
                    height: size,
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
                    <Stack
                        spacing={1}
                        alignItems="center"
                        justifyContent="center"
                        sx={{ p: 2, width: "100%", height: "100%" }}
                    >
                        <PaperclipIcon size={32} />
                        <Typography
                            variant="caption"
                            color="text.primary"
                            fontWeight={500}
                            sx={{
                                textAlign: "center",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap",
                                maxWidth: "100%",
                                px: 1,
                            }}
                        >
                            {currentSource.name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                            {currentSource.text_size}
                        </Typography>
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
                            <CloseIcon size={14} />
                        </IconButton>
                    </Stack>
                ) : (
                    <Stack
                        spacing={1}
                        alignItems="center"
                        justifyContent="center"
                        sx={{ p: 2 }}
                    >
                        {label && (
                            <Typography variant="body2" fontWeight={500}>
                                {label}
                            </Typography>
                        )}
                        <UploadIcon size={32} color="#9e9e9e" />
                        <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{ textAlign: "center" }}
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
                    sx={{ maxWidth: size }}
                >
                    {displayHelperText}
                </Typography>
            )}
        </Stack>
    )
}

export default PdfUploader
