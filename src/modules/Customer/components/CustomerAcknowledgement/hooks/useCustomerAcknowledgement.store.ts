import { create } from "zustand"
import type { AccountTypeValue } from "@/utils/account_types"

export interface SignedDocument {
    source: string
    mime_type: string
    size: number
    name: string
    ext: string
}

export interface SignatureData {
    signature: string
    ip_address: string
    timestamp: string
}

export interface CorporateInformation {
    date_incorporation: string
    business_name: string
    business_type: string
    country: {
        name: string
        alpha: string
    }
    province: {
        name: string
        code: string
    }
    street_address: string
    type_location: string
    city: {
        name: string
        country_code: string
        state_code: string
    }
    postal_code: string
    business_phone: string
}

interface CustomerAcknowledgementState {
    selected_account_type: AccountTypeValue | null
    current_step: "select_type" | "corporate_info" | "acknowledgement" | "account_application" | "additional_info" | "completed"

    joint_members_emails: string[]
    corporate_information: CorporateInformation | null

    acknowledgement_signature: SignatureData | null
    acknowledgement_document: SignedDocument | null

    additional_documents: SignedDocument[]

    is_submitting: boolean
}

interface CustomerAcknowledgementActions {
    setSelectedAccountType: (accountType: AccountTypeValue) => void
    setCurrentStep: (step: CustomerAcknowledgementState["current_step"]) => void

    setJointMembersEmails: (emails: string[]) => void
    addJointMemberEmail: (email: string) => void
    removeJointMemberEmail: (email: string) => void

    setCorporateInformation: (info: CorporateInformation) => void
    clearCorporateInformation: () => void

    setAcknowledgementSignature: (signature: SignatureData) => void
    setAcknowledgementDocument: (document: SignedDocument) => void

    addAdditionalDocument: (document: SignedDocument) => void
    clearAdditionalDocuments: () => void

    setIsSubmitting: (isSubmitting: boolean) => void

    reset: () => void
}

const initialState: CustomerAcknowledgementState = {
    selected_account_type: null,
    current_step: "select_type",

    joint_members_emails: [],
    corporate_information: null,

    acknowledgement_signature: null,
    acknowledgement_document: null,

    additional_documents: [],

    is_submitting: false,
}

export const useCustomerAcknowledgementStore = create<CustomerAcknowledgementState & CustomerAcknowledgementActions>((set) => ({
    ...initialState,

    setSelectedAccountType: (accountType) => set(() => ({
        selected_account_type: accountType,
        current_step: accountType === "corporate" ? "corporate_info" : "acknowledgement",
    })),

    setCurrentStep: (step) => set({ current_step: step }),

    setJointMembersEmails: (emails) => set({ joint_members_emails: emails }),

    addJointMemberEmail: (email) => set((state) => ({
        joint_members_emails: [...state.joint_members_emails, email],
    })),

    removeJointMemberEmail: (email) => set((state) => ({
        joint_members_emails: state.joint_members_emails.filter((e) => e !== email),
    })),

    setCorporateInformation: (info) => set({ corporate_information: info }),
    clearCorporateInformation: () => set({ corporate_information: null }),

    setAcknowledgementSignature: (signature) => set({ acknowledgement_signature: signature }),

    setAcknowledgementDocument: (document) => set({ acknowledgement_document: document }),

    addAdditionalDocument: (document) => set((state) => ({
        additional_documents: [...state.additional_documents, document],
    })),

    clearAdditionalDocuments: () => set({ additional_documents: [] }),

    setIsSubmitting: (isSubmitting) => set({ is_submitting: isSubmitting }),

    reset: () => set(initialState),
}))
