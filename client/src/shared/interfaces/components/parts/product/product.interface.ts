import type { ProductFragment } from '@/__generated__/directus/output'
import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'

export interface IProduct extends IClassName {
	Element?: 'div' | 'li'
	product: ProductFragment
}
