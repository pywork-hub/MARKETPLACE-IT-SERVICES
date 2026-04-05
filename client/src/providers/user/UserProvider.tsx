import { useCurrentUser } from '@/hooks/api/server/user/useCurrentUser.hook'
import type { IUserIsAuthenticated } from '@/shared/interfaces/store/user/user.interface'

export default function UserProvider({
	isAuthenticated,
}: IUserIsAuthenticated) {
	useCurrentUser({ isAuthenticated })

	return null
}
