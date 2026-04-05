import { useEffect, useRef } from 'react'

export const useOutsideExternal = <T extends HTMLElement>(
	isShow: boolean,
	setIsShow: (isShow: boolean) => void
) => {
	const buttonRef = useRef<HTMLButtonElement>(null)
	const ref = useRef<T>(null)

	const toggle = () => setIsShow(!isShow)

	const handleClickOutside = (event: any) => {
		if (!ref.current || !buttonRef.current) return

		if (
			!ref.current.contains(event.target) &&
			!buttonRef.current.contains(event.target)
		) {
			setIsShow(false)
		}
	}

	useEffect(() => {
		document.addEventListener('click', handleClickOutside, true)

		return () => {
			document.removeEventListener('click', handleClickOutside, true)
		}
	})

	return { toggle, ref, buttonRef, isShow }
}
