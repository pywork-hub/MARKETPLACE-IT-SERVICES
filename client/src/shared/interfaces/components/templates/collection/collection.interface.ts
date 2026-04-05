import type { CollectionFragment } from '@/__generated__/directus/output'
import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'

export interface ICollection extends IClassName {
	collection: CollectionFragment
}
