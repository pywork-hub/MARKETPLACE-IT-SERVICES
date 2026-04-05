import NotFoundPage from '@/app/not-found'
import { NO_INDEX_PAGE } from '@/base/global/global.base'
import PageScreen from '@/components/screens/PUBLIC/page/Page'
import { usePage } from '@/hooks/api/directus/queries/page/usePage.hook'
import { usePageSeo } from '@/hooks/api/directus/queries/seo/usePageSeo.hook'
import type { ISlugParams } from '@/shared/interfaces/common/param/param.interface'

export async function generateMetadata({ params }: ISlugParams) {
	const { slug } = await params

	if (!slug) {
		return
	}

	const { seo } = await usePageSeo({ slug })

	if (!seo) {
		return
	}

	return {
		title: seo?.title,
		description: seo?.description,
		...(!seo?.is_index && NO_INDEX_PAGE),
	}
}

export default async function Page({ params }: ISlugParams) {
	const { slug } = await params

	if (!slug) {
		return <NotFoundPage />
	}

	const { page } = await usePage({ slug })

	if (!page) {
		return <NotFoundPage />
	}

	return <PageScreen page={page} />
}
