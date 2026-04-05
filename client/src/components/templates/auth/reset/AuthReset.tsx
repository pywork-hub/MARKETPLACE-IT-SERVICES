import { AUTH_CONTENT_BASE } from '@/base/content/templates/auth/auth.base'
import Field from '@/components/elements/form/field/Field'
import Password from '@/components/elements/form/password/Password'
import Loader from '@/components/elements/loader/Loader'
import { useJwtAuthReset } from '@/hooks/api/server/auth/jwt/useJwtAuthReset.hook'
import type { IAuthForm } from '@/shared/interfaces/components/templates/auth/auth.interface'
import { FORM_VALIDATIONS } from '@/validations/form/form.validations'
import type { FC } from 'react'
import styles from '../Auth.module.scss'

const AuthReset: FC<IAuthForm> = ({ closeForm }) => {
	const { form } = useJwtAuthReset({ closeForm })

	return (
		<form className={styles.form} onSubmit={form.handleSubmit(form.onSubmit)}>
			{form.step === 1 ? (
				<Field
					{...form.register(
						'email',
						FORM_VALIDATIONS.EMAIL({
							required: AUTH_CONTENT_BASE.FORM.EMAIL.VALIDATIONS.REQUIRED,
							message: AUTH_CONTENT_BASE.FORM.EMAIL.VALIDATIONS.REGEX,
						})
					)}
					key="email"
					inputClassName={styles.field}
					placeholder={AUTH_CONTENT_BASE.FORM.EMAIL.PLACEHOLDER}
					error={form.formState.errors.email}
				/>
			) : form.step === 2 ? (
				<Field
					{...form.register(
						'code',
						FORM_VALIDATIONS.VERIFICATION_CODE({
							required:
								AUTH_CONTENT_BASE.FORM.VERIFICATION_CODE.VALIDATIONS.REQUIRED,
							message:
								AUTH_CONTENT_BASE.FORM.VERIFICATION_CODE.VALIDATIONS.REGEX,
						})
					)}
					key="code"
					inputClassName={styles.field}
					placeholder={AUTH_CONTENT_BASE.FORM.VERIFICATION_CODE.PLACEHOLDER}
					error={form.formState.errors.code}
				/>
			) : (
				<>
					<Password
						{...form.register('new_password', {
							...FORM_VALIDATIONS.MATCH({
								matchValue: form.confirm_new_password,
								message: AUTH_CONTENT_BASE.FORM.PASSWORD.VALIDATIONS.MISMATCH,
							}),
							...FORM_VALIDATIONS.LENGTH({
								required:
									AUTH_CONTENT_BASE.FORM.PASSWORD.VALIDATIONS.REQUIRED.NEW,
								minLength: {
									value: 6,
									message:
										AUTH_CONTENT_BASE.FORM.PASSWORD.VALIDATIONS.MIN_LENGTH,
								},
								maxLength: {
									value: 30,
									message:
										AUTH_CONTENT_BASE.FORM.PASSWORD.VALIDATIONS.MAX_LENGTH,
								},
							}),
						})}
						boxClassName={styles.password}
						inputClassName={styles.input}
						switchClassName={styles.switch}
						placeholder={AUTH_CONTENT_BASE.FORM.PASSWORD.PLACEHOLDER.NEW}
						error={form.formState.errors.new_password}
					/>
					<Password
						{...form.register('confirm_new_password', {
							...FORM_VALIDATIONS.MATCH({
								matchValue: form.new_password,
								message: AUTH_CONTENT_BASE.FORM.PASSWORD.VALIDATIONS.MISMATCH,
							}),
							...FORM_VALIDATIONS.LENGTH({
								required:
									AUTH_CONTENT_BASE.FORM.PASSWORD.VALIDATIONS.REQUIRED
										.NEW_CONFIRM,
								minLength: {
									value: 6,
									message:
										AUTH_CONTENT_BASE.FORM.PASSWORD.VALIDATIONS.MIN_LENGTH,
								},
								maxLength: {
									value: 30,
									message:
										AUTH_CONTENT_BASE.FORM.PASSWORD.VALIDATIONS.MAX_LENGTH,
								},
							}),
						})}
						boxClassName={styles.password}
						inputClassName={styles.input}
						switchClassName={styles.switch}
						placeholder={
							AUTH_CONTENT_BASE.FORM.PASSWORD.PLACEHOLDER.NEW_CONFIRM
						}
						error={form.formState.errors.confirm_new_password}
					/>
				</>
			)}
			{form.isLoading ? (
				<div className={styles.submit}>
					<Loader className={styles.loader} />
				</div>
			) : (
				<button className={styles.submit}>
					{form.step === 1
						? AUTH_CONTENT_BASE.RESET.BUTTONS.VERIFICATION
						: form.step === 2
							? AUTH_CONTENT_BASE.RESET.BUTTONS.CONFIRMATION
							: AUTH_CONTENT_BASE.RESET.BUTTONS.SUBMIT}
				</button>
			)}
		</form>
	)
}

export default AuthReset
