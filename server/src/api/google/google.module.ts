import { Module } from '@nestjs/common'
import { DirectusService } from '../directus/directus.service'
import { GoogleResolver } from './google.resolver'
import { GoogleService } from './google.service'

@Module({
	providers: [GoogleResolver, GoogleService, DirectusService],
})
export class GoogleModule {}
