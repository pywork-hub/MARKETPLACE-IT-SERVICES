import { Field, InputType } from '@nestjs/graphql'

@InputType()
export class JwtResetInput {
	@Field(() => String)
	email: string

	@Field(() => String)
	new_password: string

	@Field(() => String)
	confirm_new_password: string
}
