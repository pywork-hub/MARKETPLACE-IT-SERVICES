import { Field, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class CurrentUser {
	@Field(() => String)
	first_name: string

	@Field(() => String)
	last_name: string

	@Field(() => String)
	username: string

	@Field(() => String)
	avatar: string
}
