import { Injectable } from '@nestjs/common'
import { hash } from 'argon2'
import type { Response } from 'express'
import { AUTH_ERROR } from 'src/errors/server/auth/auth.error'
import { PrismaService } from 'src/prisma/prisma.service'
import type { IGoogleProfile } from 'src/shared/interfaces/google/google.interface'
import { formatCurrentUser } from 'src/utils/formats/user/format-current-user.util'
import { DirectusService } from '../directus/directus.service'
import { AuthService } from '../server/auth/auth.service'
import { SELECT_CURRENT_USER } from '../server/user/selects/current/current.select'

@Injectable()
export class GoogleService {
	constructor(
		private readonly prisma: PrismaService,
		private readonly authService: AuthService,
		private readonly directusService: DirectusService
	) {}

	async auth(code: string, response: Response) {
		const { access_token } = await this.getGoogleToken(code)

		const profile = await this.getGoogleProfile(access_token)

		if (!profile) {
			return AUTH_ERROR.LOGIN()
		}

		let user = await this.prisma.user.findUnique({
			where: {
				email: profile.email,
			},
		})

		if (!user) {
			try {
				await this.prisma.$transaction(async (prisma) => {
					const username = await this.authService.generateUniqueUsername(
						prisma,
						profile.email
					)

					user = await prisma.user.create({
						data: {
							google_token: profile.sub,
							first_name: profile?.given_name,
							last_name: profile?.family_name,
							username,
							email: profile.email,
							password: await hash(`${profile.email}-${profile.sub}`),
						},
						select: SELECT_CURRENT_USER,
					})
				})
			} catch {
				return AUTH_ERROR.LOGIN()
			}
		}

		if (!user) {
			return AUTH_ERROR.LOGIN()
		}

		try {
			await this.authService.issueTokens(user.id, response, true)

			return formatCurrentUser(user)
		} catch {
			return AUTH_ERROR.LOGIN()
		}
	}

	async getGoogleProfile(accessToken: string): Promise<IGoogleProfile> {
		try {
			const response = await fetch(
				'https://www.googleapis.com/oauth2/v3/userinfo',
				{
					method: 'GET',
					headers: {
						Authorization: `Bearer ${accessToken}`,
					},
				}
			)

			return response.json()
		} catch {
			return AUTH_ERROR.LOGIN()
		}
	}

	async getGoogleToken(code: string) {
		try {
			const params = new URLSearchParams()

			params.append('code', code)
			params.append('client_id', process.env.GOOGLE_ID as string)
			params.append('client_secret', process.env.GOOGLE_TOKEN as string)
			params.append('redirect_uri', 'postmessage')
			params.append('grant_type', 'authorization_code')

			const response = await fetch('https://oauth2.googleapis.com/token', {
				method: 'POST',
				body: params,
				headers: {
					'Content-Type': 'application/x-www-form-urlencoded',
				},
			})

			return response.json()
		} catch {
			return AUTH_ERROR.LOGIN()
		}
	}
}
