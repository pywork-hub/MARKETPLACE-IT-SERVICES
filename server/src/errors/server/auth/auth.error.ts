import { BadRequestException, UnauthorizedException } from '@nestjs/common'

export const AUTH_ERROR = {
	NOT_ENOUGH_RIGHTS: () => {
		throw new UnauthorizedException(
			'You do not have sufficient permissions to perform this action.'
		)
	},
	UNAUTHORIZED: () => {
		throw new UnauthorizedException('Please log in to your account.')
	},
	PASSWORD_MISMATCH: () => {
		throw new BadRequestException('The passwords you entered do not match.')
	},
	LOGOUT: () => {
		throw new BadRequestException('Failed to log out. Please try again later.')
	},
	REGISTER: () => {
		throw new BadRequestException(
			'Failed to complete registration. Please try again later.'
		)
	},
	LOGIN: () => {
		throw new BadRequestException('Failed to log in. Please try again later.')
	},
	RESET: () => {
		throw new BadRequestException(
			'Failed to reset the password. Please try again later.'
		)
	},
}
