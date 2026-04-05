import type { CategoryFragment } from '@/__generated__/directus/output'
import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'

export interface ICategory extends IClassName {
	Element?: 'div' | 'li'
	category: CategoryFragment
}
