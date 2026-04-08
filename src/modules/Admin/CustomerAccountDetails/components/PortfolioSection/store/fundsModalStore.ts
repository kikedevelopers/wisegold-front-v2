import { create } from "zustand"

export type FundsModalType = "deposit" | "withdrawal" | null

interface FundsModalState {
    isOpen: boolean
    modalType: FundsModalType
    accountId: string | null
    currency: string
    openModal: (type: Exclude<FundsModalType, null>, accountId: string, currency?: string) => void
    closeModal: () => void
    resetState: () => void
}

const initialState = {
    isOpen: false,
    modalType: null as FundsModalType,
    accountId: null as string | null,
    currency: "USD",
}

export const useFundsModalStore = create<FundsModalState>((set) => ({
    ...initialState,
    openModal: (type, accountId, currency = "USD") =>
        set({
            isOpen: true,
            modalType: type,
            accountId,
            currency,
        }),
    closeModal: () => set({ isOpen: false }),
    resetState: () => set(initialState),
}))
