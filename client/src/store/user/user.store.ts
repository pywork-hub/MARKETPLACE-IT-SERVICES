import type { IUserStore } from '@/shared/interfaces/store/user/user.interface'
import { create } from 'zustand'

export const useUserStore = create<IUserStore>((set, get) => ({
	user: null,
	isUserLoading: true,
	setUser: (user) =>
		set({
			user,
			isUserLoading: false,
		}),
}))
