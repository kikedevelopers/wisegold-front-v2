import dayjs from "dayjs"
import InfoTable from "./InfoTable"
import type { ClientDataTransformed } from "@module/Customer/schemas/clientData.schema"

interface PersonalInfoTableProps {
    clientData: ClientDataTransformed
}

const PersonalInfoTable = ({ clientData }: PersonalInfoTableProps) => {
    const formatDate = (dateString: string): string => {
        if (!dateString) return "—"
        return dayjs(dateString).format("YYYY-MM-DD")
    }

    const rows = [
        { label: "Date of Birth", value: formatDate(clientData.date_birth) },
        { label: "SIN/SSN/ITIN/TAXID/CC", value: clientData.document_identity.primary_id || "—" },
        { label: "Secondary ID Type", value: clientData.document_identity.type_document_id || "—" },
        { label: "Secondary ID Number", value: clientData.document_identity.document_id_number || "—" },
        { label: "Secondary ID Expiration", value: formatDate(clientData.document_identity.document_id_expiration) },
    ]

    return <InfoTable rows={rows} />
}

export default PersonalInfoTable
