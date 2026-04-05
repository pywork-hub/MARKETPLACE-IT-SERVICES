import {
	type DirectusPageQuery,
	type DirectusPageQueryVariables,
	DirectusPageDocument,
} from '@/__generated__/directus/output'
import { apolloClient } from '@/api/apollo/apollo.client'
import type { ISlug } from '@/shared/interfaces/common/param/param.interface'

export const usePage = async ({ slug }: ISlug) => {
	const { data } = await apolloClient().query<
		DirectusPageQuery,
		DirectusPageQueryVariables
	>({
		query: DirectusPageDocument,
		variables: {
			slug,
		},
	})

	return {
		page: data?.page?.[0],
	}
}
