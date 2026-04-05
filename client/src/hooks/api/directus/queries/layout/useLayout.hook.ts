import {
	type DirectusLayoutQuery,
	type DirectusLayoutQueryVariables,
	DirectusLayoutDocument,
} from '@/__generated__/directus/output'
import { apolloClient } from '@/api/apollo/apollo.client'

export const useLayout = async () => {
	const { data } = await apolloClient().query<
		DirectusLayoutQuery,
		DirectusLayoutQueryVariables
	>({
		query: DirectusLayoutDocument,
	})

	return {
		layout: data,
	}
}
