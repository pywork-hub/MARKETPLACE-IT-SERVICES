import {
	type DirectusPageSeoQuery,
	type DirectusPageSeoQueryVariables,
	DirectusPageSeoDocument,
} from '@/__generated__/directus/output'
import { apolloClient } from '@/api/apollo/apollo.client'
import type { ISlug } from '@/shared/interfaces/common/param/param.interface'

export const usePageSeo = async ({ slug }: ISlug) => {
	const { data } = await apolloClient().query<
		DirectusPageSeoQuery,
		DirectusPageSeoQueryVariables
	>({
		query: DirectusPageSeoDocument,
		variables: {
			slug,
		},
	})

	return {
		seo: data?.page?.[0]?.seo,
	}
}
