import {
	useJwtRegisterMutation,
	useMailerVerifyMutation,
	type JwtRegisterInput,
} from '@/__generated__/server/output'
import { APOLLO_OPTIONS } from '@/api/apollo/options/apollo.options'
import { AUTH_SUCCESS } from '@/notifications/success/auth/auth.success'
import type { IAuthForm } from '@/shared/interfaces/components/templates/auth/auth.interface'
import { useUserStore } from '@/store/user/user.store'
import { useEffect, useState } from 'react'
import { useForm, useWatch, type SubmitHandler } from 'react-hook-form'

export const useJwtAuthRegister = ({ closeForm }: IAuthForm) => {
	const form = useForm<JwtRegisterInput>({
		mode: 'onSubmit',
		defaultValues: {
			is_remember: true,
		},
	})

	const { password, confirm_password } = useWatch({
		control: form.control,
	})

	const { setUser } = useUserStore()

	const [isVerification, setIsVerification] = useState(false)

	const [mailerVerifyMutation, { loading: mailerLoading }] =
		useMailerVerifyMutation(APOLLO_OPTIONS)
	const [registerMutation, { loading }] = useJwtRegisterMutation(APOLLO_OPTIONS)

	const onSubmit: SubmitHandler<JwtRegisterInput> = async (input) => {
		const {
			first_name,
			last_name,
			email,
			code,
			password,
			confirm_password,
			is_remember,
		} = input

		if (!isVerification) {
			await mailerVerifyMutation({
				variables: {
					input: {
						email,
						is_unique: true,
					},
				},
				onCompleted: () => setIsVerification(true),
			})
		} else {
			await registerMutation({
				variables: {
					input: {
						first_name,
						last_name,
						email,
						password,
						confirm_password,
						is_remember,
						code,
					},
				},
				onCompleted: ({ jwtRegister }) => {
					setUser(jwtRegister)
					closeForm()

					return AUTH_SUCCESS.REGISTER()
				},
			})
		}
	}

	useEffect(() => {
		if (password || confirm_password) {
			form.trigger(['password', 'confirm_password'])
		}
	}, [password, confirm_password])

	return {
		form: {
			...form,
			password,
			confirm_password,
			isVerification,
			isLoading: loading || mailerLoading,
			onSubmit,
		},
	}
}
