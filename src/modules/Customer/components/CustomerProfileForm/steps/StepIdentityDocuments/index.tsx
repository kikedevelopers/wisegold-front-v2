import TextField from "@component/TextField"
import DatePicker from "@component/DatePicker"
import IdentityDocumentSearch from "@component/IdentityDocumentSearch"
import { DocumentUploader, PdfUploader } from "@component/FileUploader"
import Form from "@component/Form"
import { Grid, Stack, Typography } from "@mui/material"
import Subtitle from "../../components/Subtitle"
import { useStepIdentityDocuments } from "./hooks/useStepIdentityDocuments"
import dayjs from "dayjs"

const StepIdentityDocuments = () => {
    const {
        control,
        errors,
        handleStepSubmit,
        handleFileChange,
        handleFileRemove,
        hasImages,
        hasPdf,
        attachmentError,
    } = useStepIdentityDocuments()

    return (
        <Form id="onboarding-form" onSubmit={handleStepSubmit}>
            <Stack spacing={2}>
                <Grid container spacing={2}>
                    <Grid size={12}>
                        <Subtitle
                            label="Upload your document images and complete the required information."
                        />
                    </Grid>
                    <Grid size={10}>
                        <Stack direction="row" gap={2} mb={2}>
                            <TextField
                                label="Primary ID"
                                isControlled
                                control={control}
                                controllerName="primary_doc_number"
                                error={!!errors.primary_doc_number}
                                helperText={errors.primary_doc_number?.message}
                            />
                            <IdentityDocumentSearch
                                label="Secondary ID Type"
                                isControlled
                                control={control}
                                controllerName="doc_type"
                                error={!!errors.doc_type}
                                helperText={errors.doc_type?.message}
                            />
                        </Stack>
                        <Stack direction="row" gap={2}>
                            <TextField
                                label="Secondary ID Number"
                                isControlled
                                control={control}
                                controllerName="doc_number"
                                error={!!errors.doc_number}
                                helperText={errors.doc_number?.message}
                            />
                            <DatePicker
                                label="Secondary ID Expiration Date"
                                isControlled
                                control={control}
                                controllerName="expired_at"
                                error={!!errors.expired_at}
                                helperText={errors.expired_at?.message}
                                minDate={dayjs().add(1, "day")}
                            />
                        </Stack>
                    </Grid>
                </Grid>

                <Grid container spacing={2}>
                    <Grid size={12}>
                        <Stack direction="row" gap={3} sx={{
                            "& > .MuiStack-root": {
                                width: "calc(100% / 2.8)",
                            }
                        }} >
                            {!hasPdf && (
                                <>
                                    <DocumentUploader
                                        label="Front Side"
                                        qrUrl="https://example.com/upload/front"
                                        onChange={(result) => handleFileChange(result, "front_side")}
                                        onRemove={() => handleFileRemove("front_side")}
                                        error={!!attachmentError}
                                    />
                                    <DocumentUploader
                                        label="Back Side"
                                        qrUrl="https://example.com/upload/back"
                                        onChange={(result) => handleFileChange(result, "back_side")}
                                        onRemove={() => handleFileRemove("back_side")}
                                        error={!!attachmentError}
                                    />
                                </>
                            )}
                            {!hasImages && (
                                <PdfUploader
                                    onChange={(result) => handleFileChange(result, "pdf")}
                                    onRemove={() => handleFileRemove("pdf")}
                                    error={!!attachmentError}
                                />
                            )}
                        </Stack>
                        {attachmentError && (
                            <Typography variant="caption" color="error" sx={{ mt: 1, display: "block" }}>
                                {attachmentError}
                            </Typography>
                        )}
                    </Grid>
                </Grid>
            </Stack>
        </Form>
    )
}

export default StepIdentityDocuments