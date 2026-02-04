import InfoTable from "./InfoTable"
import type { ClientDataTransformed } from "@module/Customer/schemas/clientData.schema"

interface ContactInfoTableProps {
    clientData: ClientDataTransformed
}

const ContactInfoTable = ({ clientData }: ContactInfoTableProps) => {
    const rows = [
        { label: "Email", value: clientData.email || "—" },
        { label: "Mobile Phone", value: clientData.mobile_phone || "—" },
        { label: "Work Phone", value: clientData.work_phone || "—" },
        { label: "Home Phone", value: clientData.home_phone || "—" },
        { label: "Country of Citizenship", value: clientData.country_citizenship || "—" },
        { label: "Country of Residency", value: clientData.country_resident || "—" },
        { label: "State / Province", value: clientData.state_province || "—" },
        { label: "City", value: clientData.city || "—" },
        { label: "Physical Address", value: clientData.address || "—" },
        { label: "Zip Code", value: clientData.zip_code || "—" },
    ]

    return <InfoTable title="Personal Information" rows={rows} />
}

export default ContactInfoTable
