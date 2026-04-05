import { Cookie } from '@/shared/enums/cookie/cookie.enum'
import type { ReadonlyRequestCookies } from 'next/dist/server/web/spec-extension/adapters/request-cookies'

export const formatCookies = (cookies: ReadonlyRequestCookies): string => {
	return cookies
		.getAll()
		.filter((c) =>
			[Cookie.REFRESH_TOKEN, Cookie.ACCESS_TOKEN].includes(c.name as any)
		)
		.map((c) => `${c.name}=${c.value}`)
		.join('; ')
}
