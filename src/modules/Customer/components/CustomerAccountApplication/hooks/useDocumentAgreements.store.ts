import { create } from "zustand"

interface DocumentAgreementsState {
    masterAgreement: boolean
    intermediaryAuthority: boolean
    customerAccountSynopsis: boolean
    showErrors: boolean
    setMasterAgreement: (value: boolean) => void
    setIntermediaryAuthority: (value: boolean) => void
    setCustomerAccountSynopsis: (value: boolean) => void
    setShowErrors: (value: boolean) => void
    areAllChecked: () => boolean
    getFirstUncheckedKey: () => "masterAgreement" | "intermediaryAuthority" | "customerAccountSynopsis" | null
    reset: () => void
}

export const useDocumentAgreementsStore = create<DocumentAgreementsState>((set, get) => ({
    masterAgreement: false,
    intermediaryAuthority: false,
    customerAccountSynopsis: false,
    showErrors: false,
    setMasterAgreement: (value) => set({ masterAgreement: value }),
    setIntermediaryAuthority: (value) => set({ intermediaryAuthority: value }),
    setCustomerAccountSynopsis: (value) => set({ customerAccountSynopsis: value }),
    setShowErrors: (value) => set({ showErrors: value }),
    areAllChecked: () => {
        const state = get()
        return state.masterAgreement && state.intermediaryAuthority && state.customerAccountSynopsis
    },
    getFirstUncheckedKey: () => {
        const state = get()
        if (!state.masterAgreement) return "masterAgreement"
        if (!state.intermediaryAuthority) return "intermediaryAuthority"
        if (!state.customerAccountSynopsis) return "customerAccountSynopsis"
        return null
    },
    reset: () =>
        set({
            masterAgreement: false,
            intermediaryAuthority: false,
            customerAccountSynopsis: false,
            showErrors: false,
        }),
}))
