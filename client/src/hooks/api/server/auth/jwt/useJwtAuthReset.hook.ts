import {
	useJwtResetMutation,
	useMailerConfirmMutation,
	useMailerVerifyMutation,
	type JwtResetInput,
	type MailerConfirmInput,
} from '@/__generated__/server/output'
import { APOLLO_OPTIONS } from '@/api/apollo/options/apollo.options'
import { AUTH_SUCCESS } from '@/notifications/success/auth/auth.success'
import type { IAuthForm } from '@/shared/interfaces/components/templates/auth/auth.interface'
import { useEffect, useState } from 'react'
import { useForm, useWatch, type SubmitHandler } from 'react-hook-form'

export const useJwtAuthReset = ({ closeForm }: IAuthForm) => {
	const form = useForm<JwtResetInput & MailerConfirmInput>({
		mode: 'onSubmit',
	})

	const { new_password, confirm_new_password } = useWatch({
		control: form.control,
	})

	const [step, setStep] = useState(1)

	const [mailerVerifyMutation, { loading: mailerVerifyLoading }] =
		useMailerVerifyMutation(APOLLO_OPTIONS)
	const [mailerConfirmMutation, { loading: mailerConfirmLoading }] =
		useMailerConfirmMutation(APOLLO_OPTIONS)
	const [resetMutation, { loading }] = useJwtResetMutation(APOLLO_OPTIONS)

	const onSubmit: SubmitHandler<JwtResetInput & MailerConfirmInput> = async (
		input
	) => {
		const { email, code, new_password, confirm_new_password } = input

		if (step === 1) {
			await mailerVerifyMutation({
				variables: {
					input: {
						email,
						is_exist: true,
					},
				},
				onCompleted: () => {
					setStep(2)
					return AUTH_SUCCESS.VERIFY.EMAIL()
				},
			})
		} else if (step === 2) {
			await mailerConfirmMutation({
				variables: {
					input: {
						email,
						code,
					},
				},
				onCompleted: () => {
					setStep(3)
				},
			})
		} else {
			await resetMutation({
				variables: {
					input: {
						email,
						new_password,
						confirm_new_password,
					},
				},
				onCompleted: () => {
					closeForm()

					return AUTH_SUCCESS.RESET()
				},
			})
		}
	}

	useEffect(() => {
		if (new_password || confirm_new_password) {
			form.trigger(['new_password', 'confirm_new_password'])
		}
	}, [new_password, confirm_new_password])

	return {
		form: {
			...form,
			step,
			new_password,
			confirm_new_password,
			isLoading: loading || mailerVerifyLoading || mailerConfirmLoading,
			onSubmit,
		},
	}
}
