import { Stack } from "@mui/material"
import type { Control, FieldErrors } from "react-hook-form"
import {
    HeaderCard,
    HeaderField,
    InfoCard,
    InfoRow,
    EditRow,
} from "./InfoComponents"
import dayjs from "dayjs"
import type { AccountProfileEditFormData } from "../hooks/useAccountProfileEdit"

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
    isEditMode: boolean
    control?: Control<AccountProfileEditFormData>
    errors?: FieldErrors<AccountProfileEditFormData>
}

export const UserInfoSection = ({
    accountData,
    isEditMode,
    control,
    errors,
}: UserInfoSectionProps) => (
    <Stack spacing={2}>
        <HeaderCard>
            <Stack direction="row">
                <HeaderField label="Account Owner" value={accountData.accountOwner} />
                <HeaderField label="Type of Account" value={accountData.accountType} />
                <HeaderField label="Account Number" value={accountData.accountNumber} />
            </Stack>
        </HeaderCard>

        <InfoCard>
            {isEditMode && control ? (
                <>
                    <EditRow
                        label="Date of Birth"
                        control={control}
                        name="dateOfBirth"
                        type="date"
                        error={errors?.dateOfBirth?.message}
                    />
                    <EditRow
                        label="SIN/SSN/ITIN/TAXID/CC"
                        control={control}
                        name="sin"
                        error={errors?.sin?.message}
                    />
                    <EditRow
                        label="Secondary ID Type"
                        control={control}
                        name="secondaryIdType"
                        error={errors?.secondaryIdType?.message}
                    />
                    <EditRow
                        label="Secondary ID Number"
                        control={control}
                        name="secondaryIdNumber"
                        error={errors?.secondaryIdNumber?.message}
                    />
                    <EditRow
                        label="Secondary ID Expiration"
                        control={control}
                        name="secondaryIdExpiration"
                        type="date"
                        error={errors?.secondaryIdExpiration?.message}
                    />
                </>
            ) : (
                <>
                    <InfoRow
                        label="Date of Birth"
                        value={dayjs(accountData.dateOfBirth).format("MMMM D, YYYY")}
                    />
                    <InfoRow label="SIN/SSN/ITIN/TAXID/CC" value={accountData.sin} />
                    <InfoRow label="Secondary ID Type" value={accountData.secondaryIdType} />
                    <InfoRow label="Secondary ID Number" value={accountData.secondaryIdNumber} />
                    <InfoRow
                        label="Secondary ID Expiration"
                        value={dayjs(accountData.secondaryIdExpiration).format("MMMM D, YYYY")}
                    />
                </>
            )}
        </InfoCard>
    </Stack>
)
