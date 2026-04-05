import { Field, InputType } from '@nestjs/graphql'

@InputType()
export class JwtLoginInput {
	@Field(() => String)
	email: string

	@Field(() => String)
	password: string

	@Field(() => Boolean, { nullable: true })
	is_remember?: boolean
}
