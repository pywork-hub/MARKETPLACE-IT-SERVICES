import type { CurrentUser } from '@/__generated__/server/output'

export interface IUserIsAuthenticated {
	isAuthenticated: boolean
}

export interface IUserStoreUserOptional {
	user: CurrentUser | null
}

export interface IUserStoreUserExist {
	user: CurrentUser
}

export interface IUserStoreIsLoading {
	isUserLoading?: boolean
}

export interface IUserStoreState extends IUserStoreUserOptional {
	setUser: (user: CurrentUser | null) => void
}

export interface IUserStoreQuery
	extends IUserStoreUserOptional, IUserStoreIsLoading {}

export interface IUserStore extends IUserStoreState, IUserStoreIsLoading {}
