import { Args, Context, Mutation, Resolver } from '@nestjs/graphql'
import type { IContext } from 'src/shared/interfaces/context/context.interface'
import { CurrentUser } from '../server/user/entities/current/current.entity'
import { GoogleService } from './google.service'

@Resolver()
export class GoogleResolver {
	constructor(private readonly googleService: GoogleService) {}

	@Mutation(() => CurrentUser, { name: 'googleAuth' })
	async auth(@Context() { res }: IContext, @Args('code') code: string) {
		return this.googleService.auth(code, res)
	}
}
