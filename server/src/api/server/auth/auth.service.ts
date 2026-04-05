import { Injectable } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import type { Response } from 'express'
import { IS_PRODUCTION } from 'src/base/global/global.base'
import { AUTH_ERROR } from 'src/errors/server/auth/auth.error'
import { Cookie } from 'src/shared/enums/cookie/cookie.enum'
import type { IRequest } from 'src/shared/interfaces/context/context.interface'
import { SELECT_CURRENT_USER } from '../user/selects/current/current.select'
import { UserService } from '../user/user.service'

@Injectable()
export class AuthService {
	constructor(
		private readonly jwtService: JwtService,
		private readonly userService: UserService
	) {}

	async logout(response: Response) {
		await this.removeToken(response, Cookie.ACCESS_TOKEN)
		await this.removeToken(response, Cookie.REFRESH_TOKEN)
	}

	async checkAccessToken(
		accessToken: string,
		refreshToken: string,
		request: IRequest,
		response: Response
	) {
		let id: number

		try {
			const accessResult = await this.jwtService.verifyAsync(accessToken, {
				secret: process.env.ACCESS_TOKEN_JWT_SECRET,
			})

			id = accessResult.id
		} catch {
			return this.generateAccessToken(refreshToken, request, response)
		}

		const user = await this.userService.byId(id, SELECT_CURRENT_USER)

		if (!user) {
			await this.logout(response)

			return AUTH_ERROR.UNAUTHORIZED()
		}

		request.user = user
	}

	async issueTokens(id: number, response: Response, is_remember?: boolean) {
		const jwtData = { id }

		const accessToken = await this.jwtService.signAsync(jwtData, {
			expiresIn: `${process.env.ACCESS_TOKEN_EXPIRE_MINUTES}M` as any,
			secret: process.env.ACCESS_TOKEN_JWT_SECRET,
		})

		const refreshToken = await this.jwtService.signAsync(jwtData, {
			expiresIn: is_remember
				? (`${process.env.REFRESH_TOKEN_EXPIRE_DAYS}D` as any)
				: (`${process.env.ACCESS_TOKEN_EXPIRE_MINUTES}M` as any),
			secret: process.env.REFRESH_TOKEN_JWT_SECRET,
		})

		await this.setToken(response, accessToken, Cookie.ACCESS_TOKEN)
		await this.setToken(
			response,
			refreshToken,
			Cookie.REFRESH_TOKEN,
			is_remember
		)
	}

	async issueAccessToken(id: number, response: Response) {
		const jwtData = { id }

		const accessToken = await this.jwtService.signAsync(jwtData, {
			expiresIn: `${process.env.ACCESS_TOKEN_EXPIRE_MINUTES}M` as any,
			secret: process.env.ACCESS_TOKEN_JWT_SECRET,
		})

		await this.setToken(response, accessToken, Cookie.ACCESS_TOKEN)
	}

	async generateAccessToken(
		refreshToken: string,
		request: IRequest,
		response: Response
	) {
		try {
			const refreshResult = await this.jwtService.verifyAsync(refreshToken, {
				secret: process.env.REFRESH_TOKEN_JWT_SECRET,
			})

			const user = await this.userService.byId(
				refreshResult.id,
				SELECT_CURRENT_USER
			)

			if (!user) {
				return AUTH_ERROR.UNAUTHORIZED()
			}

			request.user = user

			await this.issueAccessToken(user.id, response)
		} catch (error) {
			console.log(error)
			await this.logout(response)
			
			return AUTH_ERROR.UNAUTHORIZED()
		}
	}

	async removeToken(response: Response, type: Cookie) {
		response.clearCookie(type, {
			httpOnly: true,
			domain: process.env.DOMAIN,
			secure: IS_PRODUCTION,
			path: '/',
			sameSite: 'lax',
		})
	}

	async setToken(
		response: Response,
		token: string,
		type: Cookie,
		is_remember?: boolean
	) {
		const options: any = {
			httpOnly: true,
			domain: process.env.DOMAIN,
			secure: IS_PRODUCTION,
			path: '/',
			sameSite: 'lax',
		}

		if (type === Cookie.ACCESS_TOKEN) {
			const expires = new Date()
			expires.setTime(
				expires.getTime() +
					Number(process.env.ACCESS_TOKEN_EXPIRE_MINUTES) * 60 * 1000
			)
			options.expires = expires
		} else if (type === Cookie.REFRESH_TOKEN && is_remember) {
			const expires = new Date()
			expires.setDate(
				expires.getDate() + Number(process.env.REFRESH_TOKEN_EXPIRE_DAYS)
			)
			options.expires = expires
		}

		response.cookie(type, token, options)
	}

	async generateUniqueUsername(prisma: any, email: string) {
		let base = this.extractUsername(email)
		let username = base
		let counter = 1

		while (true) {
			const exists = await prisma.user.findUnique({
				where: { username },
				select: { id: true },
			})

			if (!exists) {
				return username
			}

			username = `${base}${counter}`.toLowerCase()
			counter++
		}
	}

	extractUsername(email: string) {
		let username = email.split('@')[0].toLowerCase()

		username = username.replace(/[^a-z0-9_]/gi, '')

		if (!username) {
			username = 'user'
		}

		return username
	}
}
