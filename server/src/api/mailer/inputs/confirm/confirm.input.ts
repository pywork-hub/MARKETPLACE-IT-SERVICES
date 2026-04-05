import { Field, InputType } from '@nestjs/graphql'

@InputType()
export class MailerConfirmInput {
	@Field(() => String)
	email: string

	@Field(() => String)
	code: string
}
