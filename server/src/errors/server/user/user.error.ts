import { BadRequestException, NotFoundException } from '@nestjs/common'

export const USER_ERROR = {
	NOT_FOUND: () => {
		throw new NotFoundException('User not found.')
	},
	ALREADY_EXIST: () => {
		throw new BadRequestException('User already exists.')
	},
}
