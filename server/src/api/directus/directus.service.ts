import { BadRequestException, Injectable } from '@nestjs/common'
import FormData from 'form-data'
import type { FileUpload } from 'graphql-upload-ts'
import fetch from 'node-fetch'

@Injectable()
export class DirectusService {
	async uploadFiles(files: FileUpload[], folderId: string) {
		const uploads = await Promise.all(files)

		try {
			if (!uploads || !uploads.length) return []

			const uploadPromises = uploads.map((file) =>
				this.uploadFile(file, folderId)
			)

			const ids = await Promise.all(uploadPromises)

			return ids
		} catch (error) {
			console.log(error)
			throw new BadRequestException('Ошибка загрузки файлов в Directus.')
		}
	}

	async uploadFile(file: FileUpload, folderId: string) {
		try {
			const { createReadStream, filename, mimetype } = file

			const stream = createReadStream()

			const form = new FormData()

			form.append('folder', folderId)
			form.append('file', stream, { filename, contentType: mimetype })

			const response = await fetch(`${process.env.DIRECTUS_APP_URL}/files`, {
				method: 'POST',
				headers: {
					Authorization: `Bearer ${process.env.DIRECTUS_TOKEN}`,
				},
				body: form,
			})

			const data = await response.json()

			return data.data.id as string
		} catch (error) {
			console.log(error)
			throw new BadRequestException('Ошибка загрузки файла в Directus.')
		}
	}

	async deleteFile(id: string) {
		try {
			if (!id) return

			await fetch(`${process.env.DIRECTUS_APP_URL}/files/${id}`, {
				method: 'DELETE',
				headers: {
					Authorization: `Bearer ${process.env.DIRECTUS_TOKEN}`,
				},
			})
		} catch (error) {
			throw new BadRequestException('Ошибка удалении файла в Directus.')
		}
	}
}
