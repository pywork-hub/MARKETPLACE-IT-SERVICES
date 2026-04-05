export const formatFilePath = (name: string, params?: URLSearchParams) =>
	`/storage/${name}${params ? `?${params.toString()}` : ''}`
