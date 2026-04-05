import { BadRequestException, NotFoundException } from '@nestjs/common'

export const MAILER_ERROR = {
	SEND: () => {
		throw new BadRequestException(
			'Failed to send the email. Please try again later.'
		)
	},
	NOT_FOUND: () => {
		throw new NotFoundException(
			'Verification code not found. Please request a new one.'
		)
	},
	EXPIRED: () => {
		throw new BadRequestException(
			'The verification code has expired. Please request a new code.'
		)
	},
	INVALID_CODE: () => {
		throw new BadRequestException('Invalid verification code.')
	},
	ALREADY_SENT: () => {
		throw new BadRequestException(
			'The code has already been sent. Please try again in 5 minutes.'
		)
	},
}
