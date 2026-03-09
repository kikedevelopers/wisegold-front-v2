import { create } from "zustand"

interface MonthEndStatements {
    customerOnlineAccess: boolean
    retailDealerPrintout: boolean
}

interface AccountDocuments {
    completedDocsAttached: boolean
    submittingElectronically: boolean
}

interface FeesCharges {
    feePurchase: string
    feeSales: string
}

interface AccountProfileState {
    accountId: string | null
    isProfileOpen: boolean
    isEditMode: boolean
    monthEndStatements: MonthEndStatements
    accountDocuments: AccountDocuments
    feesCharges: FeesCharges
    specialInstructions: string
    setAccountId: (id: string) => void
    openProfile: (id: string) => void
    closeProfile: () => void
    toggleEditMode: () => void
    setEditMode: (isEdit: boolean) => void
    setMonthEndStatements: (data: Partial<MonthEndStatements>) => void
    setAccountDocuments: (data: Partial<AccountDocuments>) => void
    setFeesCharges: (data: Partial<FeesCharges>) => void
    setSpecialInstructions: (value: string) => void
}

export const useAccountProfileStore = create<AccountProfileState>((set) => ({
    accountId: null,
    isProfileOpen: false,
    isEditMode: false,
    monthEndStatements: { customerOnlineAccess: false, retailDealerPrintout: false },
    accountDocuments: { completedDocsAttached: false, submittingElectronically: false },
    feesCharges: { feePurchase: "", feeSales: "" },
    specialInstructions: "",
    setAccountId: (id) => set({ accountId: id }),
    openProfile: (id) => set({ accountId: id, isProfileOpen: true }),
    closeProfile: () => set({ accountId: null, isProfileOpen: false, isEditMode: false }),
    toggleEditMode: () => set((state) => ({ isEditMode: !state.isEditMode })),
    setEditMode: (isEdit) => set({ isEditMode: isEdit }),
    setMonthEndStatements: (data) =>
        set((state) => ({ monthEndStatements: { ...state.monthEndStatements, ...data } })),
    setAccountDocuments: (data) =>
        set((state) => ({ accountDocuments: { ...state.accountDocuments, ...data } })),
    setFeesCharges: (data) =>
        set((state) => ({ feesCharges: { ...state.feesCharges, ...data } })),
    setSpecialInstructions: (value) => set({ specialInstructions: value }),
}))
