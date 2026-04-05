import { Query, Resolver } from '@nestjs/graphql'
import type { ICurrentUser } from 'src/shared/interfaces/user/user.interface'
import { formatCurrentUser } from 'src/utils/formats/user/format-current-user.util'
import { Auth } from '../auth/decorator/auth.decorator'
import { CurrentUser as Me } from './decorator/current-user.decorator'
import { CurrentUser } from './entities/current/current.entity'
import { UserService } from './user.service'

@Resolver()
export class UserResolver {
	constructor(private readonly userService: UserService) {}

	@Auth()
	@Query(() => CurrentUser, { name: 'currentUser' })
	async getCurrentUser(@Me() user: ICurrentUser) {
		return formatCurrentUser(user)
	}
}
