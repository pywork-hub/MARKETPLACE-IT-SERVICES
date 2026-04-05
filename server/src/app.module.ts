import { ApolloDriver } from '@nestjs/apollo'
import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { GraphQLModule } from '@nestjs/graphql'
import { GoogleModule } from './api/google/google.module'
import { MailerModule } from './api/mailer/mailer.module'
import { AuthModule } from './api/server/auth/auth.module'
import { UserModule } from './api/server/user/user.module'
import { getGraphQLConfig } from './config/graphql.config'
import { GlobalModule } from './global.module'
import { YookassaModule } from './api/payment/yookassa/yookassa.module';

@Module({
	imports: [
		ConfigModule.forRoot({
			isGlobal: true,
		}),
		GraphQLModule.forRootAsync({
			driver: ApolloDriver,
			useFactory: getGraphQLConfig,
		}),
		GlobalModule,
		UserModule,
		MailerModule,
		AuthModule,
		GoogleModule,
		YookassaModule,
	],
})
export class AppModule {}
