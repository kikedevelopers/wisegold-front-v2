import { Stack, FormControlLabel, Checkbox, Typography } from "@mui/material"
import { SectionTitle } from "./InfoComponents"

interface AccountDocumentsSectionProps {
    completedDocsAttached: boolean
    submittingElectronically: boolean
    onCompletedDocsChange: (checked: boolean) => void
    onSubmittingElectronicallyChange: (checked: boolean) => void
}

export const AccountDocumentsSection = ({
    completedDocsAttached,
    submittingElectronically,
    onCompletedDocsChange,
    onSubmittingElectronicallyChange,
}: AccountDocumentsSectionProps) => (
    <Stack spacing={1.5}>
        <SectionTitle>Account Documents</SectionTitle>
        <FormControlLabel
            control={
                <Checkbox
                    checked={completedDocsAttached}
                    onChange={(e) => onCompletedDocsChange(e.target.checked)}
                    size="small"
                />
            }
            label={
                <Typography variant="body2" sx={{ fontSize: "0.8125rem", lineHeight: 1.5 }}>
                    Completed Account Opening Docs and Photo ID including the Customer Acknowledgement Form are attached hereto. Customer has received all required Documents (Risk Disclosure, Customer Account Terms & Conditions, Policy Statements, FAQ, and Managing Ownership).
                </Typography>
            }
        />
        <FormControlLabel
            control={
                <Checkbox
                    checked={submittingElectronically}
                    onChange={(e) => onSubmittingElectronicallyChange(e.target.checked)}
                    size="small"
                />
            }
            label={
                <Typography variant="body2" sx={{ fontSize: "0.8125rem", lineHeight: 1.5 }}>
                    Customer Submitting Documents Electronically, Photo ID and Customer Acknowledgement Form are attached hereto. Please advise when received.
                </Typography>
            }
        />
    </Stack>
)
