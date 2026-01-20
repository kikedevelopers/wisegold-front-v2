import TextField from "@component/TextField"
import DatePicker from "@component/DatePicker"
import IdentityDocumentSearch from "@component/IdentityDocumentSearch"
import { DocumentUploader } from "@component/FileUploader"
import Form from "@component/Form"
import { Grid, Stack } from "@mui/material"
import Subtitle from "../../components/Subtitle"
import { useStepIdentityDocuments } from "./hooks/useStepIdentityDocuments"
import dayjs from "dayjs"

const StepIdentityDocuments = () => {
    const { control, errors, handleStepSubmit } = useStepIdentityDocuments()

    return (
        <Form id="onboarding-form" onSubmit={handleStepSubmit}>
            <Stack spacing={4}>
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
                                controllerName="primary_id"
                                error={!!errors.primary_id}
                                helperText={errors.primary_id?.message}
                            />
                            <IdentityDocumentSearch
                                label="Secondary ID Type"
                                isControlled
                                control={control}
                                controllerName="secondary_id_type"
                                error={!!errors.secondary_id_type}
                                helperText={errors.secondary_id_type?.message}
                            />
                        </Stack>
                        <Stack direction="row" gap={2}>
                            <TextField
                                label="Secondary ID Number"
                                isControlled
                                control={control}
                                controllerName="secondary_id_number"
                                error={!!errors.secondary_id_number}
                                helperText={errors.secondary_id_number?.message}
                            />
                            <DatePicker
                                label="Secondary ID Expiration Date"
                                isControlled
                                control={control}
                                controllerName="secondary_id_expiration"
                                error={!!errors.secondary_id_expiration}
                                helperText={errors.secondary_id_expiration?.message}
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
                            <DocumentUploader
                                label="Front Side"
                                qrUrl="https://example.com/upload/front"
                                onChange={(result) => console.log("Front:", result)}
                            />
                            <DocumentUploader
                                label="Back Side"
                                qrUrl="https://example.com/upload/back"
                                onChange={(result) => console.log("Back:", result)}
                            />
                        </Stack>
                    </Grid>
                </Grid>
            </Stack>
        </Form>
    )
}

export default StepIdentityDocuments