import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'
import type { AllHTMLAttributes } from 'react'

export interface IImage
	extends Pick<AllHTMLAttributes<HTMLImageElement>, 'width' | 'height'>,
		IClassName {
	src: string
	decoding: 'async' | 'auto' | 'sync'
	loading: 'lazy' | 'eager'
	alt?: string
}
