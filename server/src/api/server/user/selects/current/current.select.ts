import type { Prisma } from '@prisma/client'

export const SELECT_CURRENT_USER: Prisma.userSelect = {
	id: true,
	first_name: true,
	last_name: true,
	username: true,
	directus_files: {
		select: {
			filename_disk: true,
		},
	},
}
