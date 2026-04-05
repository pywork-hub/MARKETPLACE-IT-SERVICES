import { IS_SERVER } from '@/base/global/global.base'
import { ApolloLink, from, HttpLink, split } from '@apollo/client'
import { onError } from '@apollo/client/link/error'
import { removeTypenameFromVariables } from '@apollo/client/link/remove-typename'
import createUploadLink from 'apollo-upload-client/public/createUploadLink.js'
import toast from 'react-hot-toast'
import { inspect } from 'util'

const removeTypenameLink = removeTypenameFromVariables()

const errorLink = onError(({ graphQLErrors, networkError }) => {
	if (graphQLErrors) {
		graphQLErrors.forEach(({ message }) => {
			if (message) {
				console.log(inspect(message, { depth: 5, colors: true }))
				if (!IS_SERVER) {
					toast.error(message)
				}
			}
		})
	}

	if (networkError) {
		IS_SERVER
			? console.log(inspect(networkError, { depth: 5, colors: true }))
			: toast.error('Network error — please try again later')
	}
})

const directusHttpLink = new HttpLink({
	uri: process.env.DIRECTUS_GRAPHQL_URL,
})

const uploadLink = createUploadLink({
	uri: process.env.SERVER_GRAPHQL_URL,
	credentials: 'include',
	headers: {
		'apollo-require-preflight': 'true',
	},
})

const httpSplitLink = split(
	(operation) => operation.operationName?.toLowerCase()?.includes('directus'),
	directusHttpLink,
	uploadLink as any
)

const cookieLink = new ApolloLink((operation, forward) => {
	const cookie = operation.getContext().cookie

	operation.setContext(({ headers = {} }) => ({
		headers: {
			...headers,
			...(cookie ? { cookie } : {}),
		},
	}))

	return forward(operation)
})

export const apolloLinks = from([
	removeTypenameLink,
	errorLink,
	cookieLink,
	httpSplitLink,
])
