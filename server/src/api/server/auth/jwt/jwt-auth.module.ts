import { Module } from '@nestjs/common'
import { MailerService } from 'src/api/mailer/mailer.service'
import { JwtAuthResolver } from './jwt-auth.resolver'
import { JwtAuthService } from './jwt-auth.service'

@Module({
	providers: [JwtAuthResolver, JwtAuthService, MailerService],
})
export class JwtAuthModule {}
