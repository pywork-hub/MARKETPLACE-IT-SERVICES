import { useGoogleAuthMutation } from '@/__generated__/server/output'
import { AUTH_SUCCESS } from '@/notifications/success/auth/auth.success'
import { useUserStore } from '@/store/user/user.store'

export const useGoogleAuth = (close: () => void) => {
	const { setUser } = useUserStore()

	const [googleAuthMutation, { loading: isLoading }] = useGoogleAuthMutation({
		onCompleted: ({ googleAuth }) => {
			setUser(googleAuth)
			close()

			return AUTH_SUCCESS.LOGIN()
		},
	})

	const onGoogle = () => {
		// @ts-ignore
		const client = google.accounts.oauth2.initCodeClient({
			client_id: process.env.GOOGLE_ID as string,
			scope: 'openid email profile',
			redirect_uri: 'postmessage',
			callback: async (response: any) => {
				await googleAuthMutation({
					variables: { code: response.code },
				})
			},
		})

		client.requestCode()
	}

	return { onGoogle, isLoading }
}
