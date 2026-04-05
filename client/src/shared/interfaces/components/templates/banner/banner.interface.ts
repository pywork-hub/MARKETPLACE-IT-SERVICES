import type { BannerFragment } from '@/__generated__/directus/output'
import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'

export interface IBanner extends IClassName {
	banner: BannerFragment
}
