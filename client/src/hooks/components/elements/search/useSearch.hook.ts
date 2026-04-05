import { PUBLIC_ROUTE } from '@/base/route/route.base'
import { useOutside } from '@/hooks/helpers/outside/useOutside.hook'
import { useState, type ChangeEvent, type KeyboardEvent } from 'react'

export const useSearch = () => {
	const outside = useOutside<HTMLDivElement>()

	const [searchTerm, setSearchTerm] = useState('')

	const onChange = ({ target }: ChangeEvent<HTMLInputElement>) => {
		setSearchTerm(target.value)
	}

	const onEnter = (e: KeyboardEvent<HTMLInputElement>) => {
		if (!searchTerm || e.key !== 'Enter') return

		window.location.replace(PUBLIC_ROUTE.SEARCH(searchTerm))
	}

	return {
		outside,
		searchTerm,
		onChange,
		onEnter,
	}
}
