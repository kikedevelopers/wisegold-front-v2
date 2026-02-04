import InfoTable from "./InfoTable"
import { getEmploymentStatusLabel } from "@component/CustomerEmploymentStatus/utils"
import { EMPLOYMENT_STATUS_WITH_COMPANY } from "@/utils/constants"
import type { ClientDataTransformed } from "@module/Customer/schemas/clientData.schema"

interface EmploymentInfoTableProps {
    clientData: ClientDataTransformed
}

const EmploymentInfoTable = ({ clientData }: EmploymentInfoTableProps) => {
    const { employment } = clientData
    const hasCompanyInfo = EMPLOYMENT_STATUS_WITH_COMPANY.includes(employment.status)

    const baseRows = [
        { label: "Employment Status", value: getEmploymentStatusLabel(employment.status) || "—" },
    ]

    const companyRows = hasCompanyInfo ? [
        { label: "Business Name", value: employment.business_name || "—" },
        { label: "Business Type", value: employment.business_type || "—" },
        { label: "Country", value: employment.country || "—" },
        { label: "State / Province / Department", value: employment.state || "—" },
        { label: "City / Municipality", value: employment.city || "—" },
        { label: "Street Address", value: employment.address_1 || "—" },
        { label: "Apartment, Suite, Unit, etc.", value: employment.address_2 || "—" },
        { label: "Zip Code / Postal Code", value: employment.zip_code || "—" },
    ] : []

    return <InfoTable title="Employment Information" rows={[...baseRows, ...companyRows]} />
}

export default EmploymentInfoTable
