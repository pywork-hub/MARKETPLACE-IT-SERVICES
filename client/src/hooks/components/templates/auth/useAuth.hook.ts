import { useOutside } from '@/hooks/helpers/outside/useOutside.hook'
import type { TypeAuth } from '@/shared/types/components/templates/auth/auth.type'
import { useState } from 'react'

export const useAuth = () => {
	const [type, setType] = useState<TypeAuth>('LOGIN')

	const outside = useOutside<HTMLDivElement>()

	return {
		state: {
			type,
			setType,
		},
		outside,
	}
}
