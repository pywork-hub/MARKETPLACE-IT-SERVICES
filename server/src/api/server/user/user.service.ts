import { Injectable } from '@nestjs/common'
import type { Prisma } from '@prisma/client'
import { PrismaService } from 'src/prisma/prisma.service'

@Injectable()
export class UserService {
	constructor(private readonly prisma: PrismaService) {}

	async byId(id: number, select: Prisma.userSelect) {
		return this.prisma.user.findUnique({
			where: {
				id,
			},
			select,
		})
	}
}
