import { Field, InputType } from '@nestjs/graphql'

@InputType()
export class MailerVerifyInput {
	@Field(() => String)
	email: string

	@Field(() => Boolean, { nullable: true })
	is_unique?: boolean

	@Field(() => Boolean, { nullable: true })
	is_exist?: boolean
}
