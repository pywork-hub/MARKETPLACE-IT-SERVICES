export const PUBLIC_ROUTE = {
	HOME: '/',
	CATALOG: '/catalog',
	CATEGORY: (slug: string) => `/category/${slug}`,
	PRODUCT: (slug: string) => `/product/${slug}`,
	SEARCH: (searchTerm: string) => `/search?query=${searchTerm}`,
}

export const SECURE_ROUTE = {
	ACCOUNT: {
		PROFILE: '/account/profile',
		ORDERS: '/account/orders',
	},
	FAVORITES: '/favorites',
	CHECKOUT: '/checkout',
}

export const EXTERNAL_ROUTE = {
	COMMON: {
		PHONE: (phone: string) => `tel: ${phone}`,
	},
}
