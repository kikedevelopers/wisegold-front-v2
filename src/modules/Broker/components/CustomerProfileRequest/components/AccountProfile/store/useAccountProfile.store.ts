import { create } from "zustand"

interface AccountProfileState {
    accountId: string | null
    isProfileOpen: boolean
    setAccountId: (id: string) => void
    openProfile: (id: string) => void
    closeProfile: () => void
}

export const useAccountProfileStore = create<AccountProfileState>((set) => ({
    accountId: null,
    isProfileOpen: false,
    setAccountId: (id: string) => set({ accountId: id }),
    openProfile: (id: string) => set({ accountId: id, isProfileOpen: true }),
    closeProfile: () => set({ accountId: null, isProfileOpen: false }),
}))
