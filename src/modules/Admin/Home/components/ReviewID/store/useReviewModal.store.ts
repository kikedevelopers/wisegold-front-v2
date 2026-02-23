import { create } from "zustand"

interface ReviewModalState {
    isOpen: boolean
    selectedId: string | null
    openModal: (id: string) => void
    closeModal: () => void
}

export const useReviewModalStore = create<ReviewModalState>((set) => ({
    isOpen: false,
    selectedId: null,
    openModal: (id: string) => set({ isOpen: true, selectedId: id }),
    closeModal: () => set({ isOpen: false, selectedId: null }),
}))
