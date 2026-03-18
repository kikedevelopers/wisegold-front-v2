import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useStatementsAgreements } from "./useStatementsAgreements"
import { useClientInformation } from "@module/Customer/hooks/useClientInformation"
import {
    createAcknowledgementSignatureSchema,
    type AcknowledgementSignatureSchemaType,
} from "../schemas/acknowledgement.schema"
import { getAccountTypeByValue, type AccountTypeValue } from "@/utils/account_types"
import { useCustomerAcknowledgementStore } from "./useCustomerAcknowledgement.store"
import { useRegisterAccount } from "./useRegisterAccount"
import type { RegisterAccountPayload } from "@/api/types/customer"
import { getGeneralStatus } from "@/api/services/customer"

interface UseCustomerAcknowledgementFormProps {
    accountType: AccountTypeValue
    onSuccess?: (accountId: string) => void
}

export const useCustomerAcknowledgementForm = ({
    accountType,
    onSuccess,
}: UseCustomerAcknowledgementFormProps) => {
    const { data: statementsData, isLoading: isLoadingStatements } = useStatementsAgreements()
    const { data: clientData, isLoading: isLoadingClientData } = useClientInformation()

    const { joint_members_emails, corporate_information } = useCustomerAcknowledgementStore()
    const { registerAccountAsync, isLoading: isSubmitting } = useRegisterAccount()

    const accountTypeInfo = getAccountTypeByValue(accountType)

    const schema = createAcknowledgementSignatureSchema()
    const form = useForm<AcknowledgementSignatureSchemaType>({
        resolver: zodResolver(schema),
        defaultValues: {
            signature: "",
            ip_address: "",
        },
        mode: "onSubmit",
    })

    const handleFormSubmit = form.handleSubmit(async (data) => {
        const payload: RegisterAccountPayload = {
            type_user: "primary",
            account_type: accountType,
            email_invitations: joint_members_emails,
            corporative_information: corporate_information || undefined,
            ip_address: data.ip_address,
            signature: data.signature,
        }

        try {
            await registerAccountAsync(payload)

            const statusResponse = await getGeneralStatus()
            const accountId = statusResponse?.data?.pending?.[0]?.id

            if (accountId) {
                onSuccess?.(accountId)
            } else {
                console.error("No account ID returned from registration")
            }
        } catch (error) {
            console.error("Error registering account:", error)
        }
    })

    const isLoading = isLoadingStatements || isLoadingClientData || isSubmitting

    const statements = statementsData?.data?.statesments ?? []
    const agreements = statementsData?.data?.agreements ?? []

    return {
        form,
        handleFormSubmit,
        isLoading,
        statements,
        agreements,
        clientData,
        accountTypeInfo,
    }
}
