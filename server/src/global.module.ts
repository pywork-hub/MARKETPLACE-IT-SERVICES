import { Global, Module } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { AuthService } from './api/server/auth/auth.service'
import { UserService } from './api/server/user/user.service'
import { PrismaService } from './prisma/prisma.service'

@Global()
@Module({
	providers: [PrismaService, JwtService, AuthService, UserService],
	exports: [PrismaService, JwtService, AuthService, UserService],
})
export class GlobalModule {}
