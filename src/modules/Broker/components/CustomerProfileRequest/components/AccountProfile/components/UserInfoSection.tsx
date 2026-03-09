import { Stack } from "@mui/material"
import {
    HeaderCard,
    HeaderField,
    InfoCard,
    InfoRow,
} from "./InfoComponents"
import dayjs from "dayjs"

interface UserInfoSectionProps {
    accountData: {
        accountOwner: string
        accountType: string
        accountNumber: string
        dateOfBirth: string
        sin: string
        secondaryIdType: string
        secondaryIdNumber: string
        secondaryIdExpiration: string
    }
}

export const UserInfoSection = ({ accountData }: UserInfoSectionProps) => (
    <Stack spacing={2}>
        <HeaderCard>
            <Stack direction="row">
                <HeaderField label="Account Owner" value={accountData.accountOwner} />
                <HeaderField
                    label="Type of Account"
                    value={accountData.accountType}
                />
                <HeaderField
                    label="Account Number"
                    value={accountData.accountNumber}
                />
            </Stack>
        </HeaderCard>

        <InfoCard>
            <InfoRow label="Date of Birth" value={dayjs(accountData.dateOfBirth).format("MMMM D, YYYY")} />
            <InfoRow label="SIN/SSN/ITIN/TAXID/CC" value={accountData.sin} />
            <InfoRow
                label="Secondary ID Type"
                value={accountData.secondaryIdType}
            />
            <InfoRow
                label="Secondary ID Number"
                value={accountData.secondaryIdNumber}
            />
            <InfoRow
                label="Secondary ID Expiration"
                value={dayjs(accountData.secondaryIdExpiration).format("MMMM D, YYYY")}
            />
        </InfoCard>
    </Stack>
)
