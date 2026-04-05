import {
	type CanActivate,
	type ExecutionContext,
	Injectable,
} from '@nestjs/common'
import { GqlExecutionContext } from '@nestjs/graphql'
import { AUTH_ERROR } from 'src/errors/server/auth/auth.error'
import { Cookie } from 'src/shared/enums/cookie/cookie.enum'
import { AuthService } from '../auth.service'

@Injectable()
export class AuthGuard implements CanActivate {
	constructor(private readonly authService: AuthService) {}

	async canActivate(context: ExecutionContext) {
		const ctx = GqlExecutionContext.create(context)
		const request = ctx.getContext().req
		const response = ctx.getContext().res

		if (
			(!request.cookies || Object.keys(request.cookies).length === 0) &&
			request.headers.cookie
		) {
			request.cookies = Object.fromEntries(
				request.headers.cookie.split('; ').map((cookie) => {
					const [name, ...rest] = cookie.split('=')

					return [name, rest.join('=')]
				})
			)
		}

		const cookiesRefreshToken = request.cookies?.[Cookie.REFRESH_TOKEN]

		if (!cookiesRefreshToken) {
			await this.authService.logout(response)

			return AUTH_ERROR.NOT_ENOUGH_RIGHTS()
		}

		const cookiesAccessToken = request.cookies?.[Cookie.ACCESS_TOKEN]
		
		if (!cookiesAccessToken) {
			await this.authService.generateAccessToken(
				cookiesRefreshToken,
				request,
				response
			)

			return true
		}

		await this.authService.checkAccessToken(
			cookiesAccessToken,
			cookiesRefreshToken,
			request,
			response
		)

		return true
	}
}
