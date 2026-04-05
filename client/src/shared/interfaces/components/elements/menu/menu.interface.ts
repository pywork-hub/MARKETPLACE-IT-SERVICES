import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'

export interface IMenuItem {
	label: string
	link?: string
	submenu: IMenuItem[]
}

export interface IMenu extends IClassName {
	submenuClassName?: string
	itemClassName?: string
	linkClassName?: string
	items: IMenuItem[]
}
