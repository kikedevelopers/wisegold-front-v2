import { InfoCard, InfoRow } from "./InfoComponents"

interface PersonalInfoSectionProps {
    accountData: {
        email: string
        mobilePhone: string
        workPhone: string
        homePhone: string
        countryOfCitizenship: string
        countryOfResidency: string
        state: string
        city: string
        physicalAddress: string
        zipCode: string
    }
}

export const PersonalInfoSection = ({ accountData }: PersonalInfoSectionProps) => (
    <InfoCard>
        <InfoRow label="Email" value={accountData.email} />
        <InfoRow label="Mobile Phone" value={accountData.mobilePhone} />
        <InfoRow label="Work Phone" value={accountData.workPhone} />
        <InfoRow label="Home Phone" value={accountData.homePhone} />
        <InfoRow
            label="Country of Citizenship"
            value={accountData.countryOfCitizenship}
        />
        <InfoRow
            label="Country of Residency"
            value={accountData.countryOfResidency}
        />
        <InfoRow label="State / Province" value={accountData.state} />
        <InfoRow label="City" value={accountData.city} />
        <InfoRow label="Physical Address" value={accountData.physicalAddress} />
        <InfoRow label="Zip Code" value={accountData.zipCode} />
    </InfoCard>
)
