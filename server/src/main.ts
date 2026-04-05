import { NestFactory } from '@nestjs/core'
import type { NestExpressApplication } from '@nestjs/platform-express'
import cookieParser from 'cookie-parser'
import { AppModule } from './app.module'
import { graphqlUploadExpress } from 'graphql-upload-ts'

async function bootstrap() {
	const app = await NestFactory.create<NestExpressApplication>(AppModule)

	app.enableCors({
		origin: (origin, callback) => {
			if (!origin) return callback(null, true)

			const url = new URL(origin)
			if (
				url.hostname === process.env.DOMAIN ||
				url.hostname.endsWith(`.${process.env.DOMAIN}`)
			) {
				callback(null, true)
			} else {
				callback(new Error('Not allowed by CORS'))
			}
		},
		credentials: true,
		allowedHeaders: [
			'Accept',
			'Content-Type',
			'X-Requested-With',
			'Apollo-Require-Preflight',
		],
		methods: ['GET', 'POST', 'OPTIONS'],
	})

	app.setGlobalPrefix('api')
	app.disable('x-powered-by')

	app.use(cookieParser())

	app.use(
		graphqlUploadExpress({
			maxFileSize: 10000000000,
			maxFiles: 10,
			overrideSendResponse: false,
		})
	)

	await app.listen(process.env.PORT ?? 4200)
}
bootstrap()
