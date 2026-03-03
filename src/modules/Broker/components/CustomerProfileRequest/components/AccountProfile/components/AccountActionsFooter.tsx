import { Stack, Button } from "@mui/material"
import { Eye, Download } from "lucide-react"

interface AccountActionsFooterProps {
    onViewDocuments: () => void
    onDownloadDocuments: () => void
}

export const AccountActionsFooter = ({
    onViewDocuments,
    onDownloadDocuments,
}: AccountActionsFooterProps) => (
    <Stack direction="row" spacing={2} justifyContent="flex-end">
        <Button
            variant="outlined"
            endIcon={<Eye size={16} />}
            onClick={onViewDocuments}
            sx={{
                textTransform: "none",
                borderRadius: 1.5,
                fontSize: "0.875rem",
                fontWeight: 500,
            }}
        >
            Client Account Documents
        </Button>
        <Button
            variant="outlined"
            endIcon={<Download size={16} />}
            onClick={onDownloadDocuments}
            sx={{
                textTransform: "none",
                borderRadius: 1.5,
                fontSize: "0.875rem",
                fontWeight: 500,
            }}
        >
            Download Client Account Documents
        </Button>
    </Stack>
)
