import {
	useJwtLoginMutation,
	type JwtLoginInput,
} from '@/__generated__/server/output'
import { APOLLO_OPTIONS } from '@/api/apollo/options/apollo.options'
import { AUTH_SUCCESS } from '@/notifications/success/auth/auth.success'
import type { IAuthForm } from '@/shared/interfaces/components/templates/auth/auth.interface'
import { useUserStore } from '@/store/user/user.store'
import { useForm, type SubmitHandler } from 'react-hook-form'

export const useJwtAuthLogin = ({ closeForm }: IAuthForm) => {
	const form = useForm<JwtLoginInput>({
		mode: 'onSubmit',
		defaultValues: {
			is_remember: true,
		},
	})

	const { setUser } = useUserStore()

	const [loginMutation, { loading }] = useJwtLoginMutation(APOLLO_OPTIONS)

	const onSubmit: SubmitHandler<JwtLoginInput> = async (input) => {
		const { email, password, is_remember } = input

		await loginMutation({
			variables: {
				input: {
					email,
					password,
					is_remember,
				},
			},
			onCompleted: ({ jwtLogin }) => {
				setUser(jwtLogin)
				closeForm()

				return AUTH_SUCCESS.LOGIN()
			},
		})
	}

	return {
		form: {
			...form,
			isLoading: loading,
			onSubmit,
		},
	}
}
