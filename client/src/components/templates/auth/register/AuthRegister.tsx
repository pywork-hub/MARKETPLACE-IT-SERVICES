import { AUTH_CONTENT_BASE } from '@/base/content/templates/auth/auth.base'
import Checkbox from '@/components/elements/form/checkbox/Checkbox'
import Field from '@/components/elements/form/field/Field'
import Password from '@/components/elements/form/password/Password'
import Loader from '@/components/elements/loader/Loader'
import { useJwtAuthRegister } from '@/hooks/api/server/auth/jwt/useJwtAuthRegister.hook'
import type { IAuthForm } from '@/shared/interfaces/components/templates/auth/auth.interface'
import { FORM_VALIDATIONS } from '@/validations/form/form.validations'
import type { FC } from 'react'
import styles from '../Auth.module.scss'

const AuthRegister: FC<IAuthForm> = ({ closeForm }) => {
	const { form } = useJwtAuthRegister({ closeForm })

	return (
		<form className={styles.form} onSubmit={form.handleSubmit(form.onSubmit)}>
			{form.isVerification ? (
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
					inputClassName={styles.field}
					placeholder={AUTH_CONTENT_BASE.FORM.VERIFICATION_CODE.PLACEHOLDER}
					error={form.formState.errors.code}
				/>
			) : (
				<>
					<Field
						{...form.register('first_name', {
							...FORM_VALIDATIONS.LENGTH({
								required:
									AUTH_CONTENT_BASE.FORM.FIRST_NAME.VALIDATIONS.REQUIRED,
								minLength: {
									value: 2,
									message:
										AUTH_CONTENT_BASE.FORM.FIRST_NAME.VALIDATIONS.MIN_LENGTH,
								},
								maxLength: {
									value: 100,
									message:
										AUTH_CONTENT_BASE.FORM.FIRST_NAME.VALIDATIONS.MAX_LENGTH,
								},
							}),
							...FORM_VALIDATIONS.RUSSIAN({
								message: AUTH_CONTENT_BASE.FORM.FIRST_NAME.VALIDATIONS.PATTERN,
							}),
						})}
						inputClassName={styles.field}
						placeholder={AUTH_CONTENT_BASE.FORM.FIRST_NAME.PLACEHOLDER}
						error={form.formState.errors.first_name}
					/>
					<Field
						{...form.register('last_name', {
							...FORM_VALIDATIONS.LENGTH({
								required: AUTH_CONTENT_BASE.FORM.LAST_NAME.VALIDATIONS.REQUIRED,
								minLength: {
									value: 2,
									message:
										AUTH_CONTENT_BASE.FORM.LAST_NAME.VALIDATIONS.MIN_LENGTH,
								},
								maxLength: {
									value: 100,
									message:
										AUTH_CONTENT_BASE.FORM.LAST_NAME.VALIDATIONS.MAX_LENGTH,
								},
							}),
							...FORM_VALIDATIONS.RUSSIAN({
								message: AUTH_CONTENT_BASE.FORM.LAST_NAME.VALIDATIONS.PATTERN,
							}),
						})}
						inputClassName={styles.field}
						placeholder={AUTH_CONTENT_BASE.FORM.LAST_NAME.PLACEHOLDER}
						error={form.formState.errors.last_name}
					/>
					<Field
						{...form.register(
							'email',
							FORM_VALIDATIONS.EMAIL({
								required: AUTH_CONTENT_BASE.FORM.EMAIL.VALIDATIONS.REQUIRED,
								message: AUTH_CONTENT_BASE.FORM.EMAIL.VALIDATIONS.REGEX,
							})
						)}
						inputClassName={styles.field}
						placeholder={AUTH_CONTENT_BASE.FORM.EMAIL.PLACEHOLDER}
						error={form.formState.errors.email}
					/>
					<Password
						{...form.register('password', {
							...FORM_VALIDATIONS.MATCH({
								matchValue: form.confirm_password,
								message: AUTH_CONTENT_BASE.FORM.PASSWORD.VALIDATIONS.MISMATCH,
							}),
							...FORM_VALIDATIONS.LENGTH({
								required:
									AUTH_CONTENT_BASE.FORM.PASSWORD.VALIDATIONS.REQUIRED.DEFAULT,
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
						placeholder={AUTH_CONTENT_BASE.FORM.PASSWORD.PLACEHOLDER.DEFAULT}
						error={form.formState.errors.password}
					/>
					<Password
						{...form.register('confirm_password', {
							...FORM_VALIDATIONS.MATCH({
								matchValue: form.password,
								message: AUTH_CONTENT_BASE.FORM.PASSWORD.VALIDATIONS.MISMATCH,
							}),
							...FORM_VALIDATIONS.LENGTH({
								required:
									AUTH_CONTENT_BASE.FORM.PASSWORD.VALIDATIONS.REQUIRED.CONFIRM,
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
						placeholder={AUTH_CONTENT_BASE.FORM.PASSWORD.PLACEHOLDER.CONFIRM}
						error={form.formState.errors.confirm_password}
					/>
					<Checkbox
						{...form.register('is_remember')}
						className={styles.remember}
						inputClassName={styles.checkbox}
						labelClassName={styles.label}
						label={AUTH_CONTENT_BASE.FORM.IS_REMEMBER}
						error={form.formState.errors.is_remember}
					/>
				</>
			)}
			{form.isLoading ? (
				<div className={styles.submit}>
					<Loader className={styles.loader} />
				</div>
			) : (
				<button className={styles.submit}>
					{AUTH_CONTENT_BASE.REGISTER.SUBMIT}
				</button>
			)}
		</form>
	)
}

export default AuthRegister
