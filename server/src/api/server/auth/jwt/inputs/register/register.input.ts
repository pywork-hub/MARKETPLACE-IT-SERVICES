import { Field, InputType } from '@nestjs/graphql'

@InputType()
export class JwtRegisterInput {
	@Field(() => String)
	first_name: string

	@Field(() => String)
	last_name: string

	@Field(() => String)
	email: string

	@Field(() => String)
	password: string

	@Field(() => String)
	confirm_password: string

	@Field(() => String)
	code: string

	@Field(() => Boolean, { nullable: true })
	is_remember?: boolean
}
