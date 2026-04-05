import type {
	HeaderFragment,
	ImageFragment,
} from '@/__generated__/directus/output'

export interface IHeader {
	header: HeaderFragment
	logo?: ImageFragment
}
