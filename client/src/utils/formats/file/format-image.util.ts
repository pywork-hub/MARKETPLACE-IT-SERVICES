import type { ImageFragment } from '@/__generated__/directus/output'
import type { TypeFileSettings } from '@/shared/types/api/directus/file/file.type'
import { formatFilePath } from './format-file-path.util'

export const formatImage = (
	image: ImageFragment | string,
	settings?: TypeFileSettings
) => {
	const params = new URLSearchParams()

	if (settings?.width) params.set('width', settings.width.toString())
	if (settings?.height) params.set('height', settings.height.toString())
	if (settings?.quality) params.set('quality', settings.quality.toString())
	if (settings?.fit) params.set('fit', settings.fit)
	if (settings?.withoutEnlargement)
		params.set('withoutEnlargement', settings.withoutEnlargement.toString())

	params.set('format', settings?.format ?? 'webp')

	const isObject = typeof image === 'object' && image !== null

	return {
		src: formatFilePath(isObject ? image.filename_disk : image, params),
		width: settings?.width,
		height: settings?.height,
		alt: isObject ? (image.description ?? undefined) : undefined,
	}
}
