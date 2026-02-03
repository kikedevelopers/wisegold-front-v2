import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useStatementsAgreements } from "./useStatementsAgreements"
import { useClientData } from "./useClientData"
import {
    createAcknowledgementSignatureSchema,
    type AcknowledgementSignatureSchemaType,
} from "../schemas/acknowledgement.schema"
import { getAccountTypeByValue, type AccountTypeValue } from "@/utils/account_types"
import { useCustomerAcknowledgementStore } from "./useCustomerAcknowledgement.store"
import dayjs from "dayjs"

interface UseCustomerAcknowledgementFormProps {
    accountType: AccountTypeValue
    onSign?: (data: AcknowledgementSignatureSchemaType) => void
}

export const useCustomerAcknowledgementForm = ({
    accountType,
    onSign,
}: UseCustomerAcknowledgementFormProps) => {
    const { data: statementsData, isLoading: isLoadingStatements } = useStatementsAgreements()
    const { data: clientData, isLoading: isLoadingClientData } = useClientData()
    
    const { setAcknowledgementSignature } = useCustomerAcknowledgementStore()
    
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

    const handleFormSubmit = form.handleSubmit((data) => {
        setAcknowledgementSignature({
            signature: data.signature,
            ip_address: data.ip_address,
            timestamp: dayjs().toISOString(),
        })
        
        onSign?.(data)
    })

    const isLoading = isLoadingStatements || isLoadingClientData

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
