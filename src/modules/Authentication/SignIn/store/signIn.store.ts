import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import localForage from 'localforage';
import dayjs from 'dayjs';

interface AccountStore {
    rememberedAccount: {
        email: string;
        createdAt: string
    } | null;
    rememberAccount: (email: string | null) => void;
}

export const useAccountStore = create<AccountStore>()(
    persist(
        (set) => ({
            rememberedAccount: null,
            rememberAccount: (email: string | null) => set(() => {
                if (!email) {
                    return {
                        rememberedAccount: null
                    }
                }
                return {
                    rememberedAccount: {
                        email,
                        createdAt: dayjs().toISOString()
                    }
                }
            }),
        }),
        {
            name: 'accounts-storage',
            storage: createJSONStorage(() => localForage as any),
        }
    )
);