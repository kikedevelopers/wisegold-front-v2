import { create } from "zustand"

export type TradeAction = "buy" | "sell"
export type MetalSymbol = "AU" | "AG" | "PT" | "PD"

interface MetalTradeState {
    isOpen: boolean
    action: TradeAction | null
    metal: MetalSymbol | null
    accountId: string | null
    metalPrice: number
    openDrawer: (
        action: TradeAction,
        metal: MetalSymbol,
        accountId: string,
        metalPrice: number
    ) => void
    closeDrawer: () => void
    resetState: () => void
}

const initialState = {
    isOpen: false,
    action: null as TradeAction | null,
    metal: null as MetalSymbol | null,
    accountId: null as string | null,
    metalPrice: 0,
}

export const useMetalTradeStore = create<MetalTradeState>((set) => ({
    ...initialState,
    openDrawer: (action, metal, accountId, metalPrice) =>
        set({
            isOpen: true,
            action,
            metal,
            accountId,
            metalPrice,
        }),
    closeDrawer: () => set({ isOpen: false }),
    resetState: () => set(initialState),
}))
