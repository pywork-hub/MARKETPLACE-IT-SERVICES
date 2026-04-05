import type {
	IFormCommonValidation,
	IFormEmailOrUsernameValidation,
	IFormLengthValidation,
	IFormMatchValidation,
	IFormMessageValidation,
	IFormNumberValidation,
	IFormRequiredValidation,
} from '@/shared/interfaces/validations/validations.interface'
import { emailRegex } from '@/utils/regex/email.regex'
import { russianRegex } from '@/utils/regex/russian.regex'
import { verificationCodeRegex } from '@/utils/regex/verification-code.regex'

export const FORM_VALIDATIONS = {
	REQUIRED: ({ required }: IFormRequiredValidation) => ({
		required,
	}),
	NUMBER: ({ required, min, max }: IFormNumberValidation) => ({
		required,
		min,
		max,
	}),
	EMAIL_OR_USERNAME: ({
		required,
		email,
		username,
	}: IFormEmailOrUsernameValidation) => ({
		required,
		validate: (value: string) => {
			const isEmail = value.includes('@')

			if (isEmail) {
				if (!emailRegex.test(value)) {
					return email.message
				}

				if (value.length > email.maxLength.value) {
					return email.maxLength.message
				}
			} else {
				if (value.length < username.minLength.value) {
					return username.minLength.message
				}
				if (value.length > username.maxLength.value) {
					return username.maxLength.message
				}
			}

			return true
		},
	}),
	LENGTH: ({
		required,
		length,
		minLength,
		maxLength,
	}: IFormLengthValidation) => ({
		required,
		length,
		minLength,
		maxLength,
	}),
	EMAIL: ({ required, message }: IFormCommonValidation) => ({
		required,
		pattern: {
			value: emailRegex,
			message,
		},
	}),
	RUSSIAN: ({ message }: IFormMessageValidation) => ({
		pattern: {
			value: russianRegex,
			message,
		},
	}),
	MATCH: ({ matchValue, message }: IFormMatchValidation) => ({
		validate: (value: string) => value === matchValue || message,
	}),
	VERIFICATION_CODE: ({ required, message }: IFormCommonValidation) => ({
		required,
		pattern: {
			value: verificationCodeRegex,
			message,
		},
	}),
}
