import '@/assets/styles/global.scss'
import { BRAND_NAME, EMAIL, WEBSITE_URL } from '@/base/global/global.base'
import Footer from '@/components/layout/footer/Footer'
import Header from '@/components/layout/header/Header'
import { useLayout } from '@/hooks/api/directus/queries/layout/useLayout.hook'
import Provider from '@/providers/Provider'
import { Cookie } from '@/shared/enums/cookie/cookie.enum'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { cookies as NextCookies } from 'next/headers'
import Script from 'next/script'
import type { PropsWithChildren } from 'react'

const inter = Inter({
	weight: ['400', '500', '600', '700'],
	display: 'swap',
	subsets: ['latin'],
	variable: '--font-inter',
	fallback: ['Arial'],
})

export const metadata: Metadata = {
	title: BRAND_NAME,
	metadataBase: new URL(WEBSITE_URL),
	openGraph: {
		siteName: BRAND_NAME,
		emails: EMAIL,
		type: 'website',
		locale: 'en_EN',
	},
	authors: [{ name: BRAND_NAME, url: WEBSITE_URL }],
	applicationName: BRAND_NAME,
}

export default async function RootLayout({ children }: PropsWithChildren) {
	const { layout } = await useLayout()

	const cookies = await NextCookies()

	return (
		<html lang="en">
			<body className={inter.variable}>
				<Provider isAuthenticated={cookies.has(Cookie.REFRESH_TOKEN)}>
					{layout?.header && (
						<Header header={layout.header} logo={layout.settings.logo} />
					)}
					<main>{children}</main>
					<Footer />
					<div id="portal" />
					<Script
						strategy="lazyOnload"
						src="https://accounts.google.com/gsi/client"
					/>
				</Provider>
			</body>
		</html>
	)
}
