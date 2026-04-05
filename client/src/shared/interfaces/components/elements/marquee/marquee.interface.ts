import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'

export interface IMarqueeItem {
	label: string
}

export interface IMarquee extends IClassName {
	marquee: IMarqueeItem[]
	listClassName?: string
	itemClassName?: string
}
