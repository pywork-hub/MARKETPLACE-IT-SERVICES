export const formatCurrentUser = (user: any) => {
	return {
		...user,
		avatar: user.directus_files?.filename_disk,
	}
}
