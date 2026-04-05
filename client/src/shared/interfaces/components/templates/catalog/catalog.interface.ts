import type { CatalogFragment } from '@/__generated__/directus/output'
import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'

export interface ICatalog extends IClassName {
	catalog: CatalogFragment
}
