import type { Control, FieldErrors } from "react-hook-form"
import { InfoCard, InfoRow, EditRow } from "./InfoComponents"
import type { AccountProfileEditFormData } from "../hooks/useAccountProfileEdit"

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
    isEditMode: boolean
    control?: Control<AccountProfileEditFormData>
    errors?: FieldErrors<AccountProfileEditFormData>
}

export const PersonalInfoSection = ({
    accountData,
    isEditMode,
    control,
    errors,
}: PersonalInfoSectionProps) => (
    <InfoCard>
        {isEditMode && control ? (
            <>
                <EditRow label="Email" name="email" control={control} error={errors?.email?.message} />
                <EditRow label="Mobile Phone" name="mobilePhone" control={control} error={errors?.mobilePhone?.message} />
                <EditRow label="Work Phone" name="workPhone" control={control} error={errors?.workPhone?.message} />
                <EditRow label="Home Phone" name="homePhone" control={control} error={errors?.homePhone?.message} />
                <EditRow label="Country of Citizenship" name="countryOfCitizenship" control={control} error={errors?.countryOfCitizenship?.message} />
                <EditRow label="Country of Residency" name="countryOfResidency" control={control} error={errors?.countryOfResidency?.message} />
                <EditRow label="State / Province" name="state" control={control} error={errors?.state?.message} />
                <EditRow label="City" name="city" control={control} error={errors?.city?.message} />
                <EditRow label="Physical Address" name="physicalAddress" control={control} error={errors?.physicalAddress?.message} />
                <EditRow label="Zip Code" name="zipCode" control={control} error={errors?.zipCode?.message} />
            </>
        ) : (
            <>
                <InfoRow label="Email" value={accountData.email} />
                <InfoRow label="Mobile Phone" value={accountData.mobilePhone} />
                <InfoRow label="Work Phone" value={accountData.workPhone} />
                <InfoRow label="Home Phone" value={accountData.homePhone} />
                <InfoRow label="Country of Citizenship" value={accountData.countryOfCitizenship} />
                <InfoRow label="Country of Residency" value={accountData.countryOfResidency} />
                <InfoRow label="State / Province" value={accountData.state} />
                <InfoRow label="City" value={accountData.city} />
                <InfoRow label="Physical Address" value={accountData.physicalAddress} />
                <InfoRow label="Zip Code" value={accountData.zipCode} />
            </>
        )}
    </InfoCard>
)
