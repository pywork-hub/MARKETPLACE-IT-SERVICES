import { Injectable } from '@nestjs/common'
import { hash, verify } from 'argon2'
import { type Response } from 'express'
import { MailerService } from 'src/api/mailer/mailer.service'
import { AUTH_ERROR } from 'src/errors/server/auth/auth.error'
import { USER_ERROR } from 'src/errors/server/user/user.error'
import { PrismaService } from 'src/prisma/prisma.service'
import { formatCurrentUser } from 'src/utils/formats/user/format-current-user.util'
import { SELECT_CURRENT_USER } from '../../user/selects/current/current.select'
import { AuthService } from '../auth.service'
import type { JwtLoginInput } from './inputs/login/login.input'
import type { JwtRegisterInput } from './inputs/register/register.input'
import type { JwtResetInput } from './inputs/reset/reset.input'

@Injectable()
export class JwtAuthService {
	constructor(
		private readonly prisma: PrismaService,
		private readonly authService: AuthService,
		private readonly mailerService: MailerService
	) {}

	async register(input: JwtRegisterInput, response: Response) {
		const {
			first_name,
			last_name,
			email,
			password,
			confirm_password,
			code,
			is_remember,
		} = input

		if (password !== confirm_password) {
			return AUTH_ERROR.PASSWORD_MISMATCH()
		}

		await this.mailerService.confirm({ email, code })

		try {
			return await this.prisma.$transaction(async (prisma) => {
				const username = await this.authService.generateUniqueUsername(
					prisma,
					email
				)

				const user = await prisma.user.create({
					data: {
						first_name,
						last_name,
						username,
						email,
						password: await hash(password),
					},
					select: SELECT_CURRENT_USER,
				})

				await this.authService.issueTokens(user.id, response, is_remember)

				return formatCurrentUser(user)
			})
		} catch (error) {
			console.log(error)
			return AUTH_ERROR.REGISTER()
		}
	}

	async login(input: JwtLoginInput, response: Response) {
		const { email, password, is_remember } = input

		const user = await this.prisma.user.findUnique({
			where: {
				email,
			},
			select: { password: true, ...SELECT_CURRENT_USER },
		})

		if (!user || !(await verify(user.password, password))) {
			return USER_ERROR.NOT_FOUND()
		}

		try {
			await this.authService.issueTokens(user.id, response, is_remember)

			return formatCurrentUser(user)
		} catch (error) {
			console.log(error)
			return AUTH_ERROR.LOGIN()
		}
	}

	async reset(input: JwtResetInput) {
		const { email, new_password, confirm_new_password } = input

		if (new_password !== confirm_new_password) {
			return AUTH_ERROR.PASSWORD_MISMATCH()
		}

		try {
			await this.prisma.user.update({
				where: {
					email,
				},
				data: {
					password: await hash(new_password),
				},
			})

			return true
		} catch (error) {
			console.log(error)
			return AUTH_ERROR.RESET()
		}
	}
}
