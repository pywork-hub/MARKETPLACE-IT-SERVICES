import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'
import type {
	DetailedHTMLProps,
	HTMLAttributes,
	PropsWithChildren,
} from 'react'

export interface IContainer
	extends
		DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>,
		PropsWithChildren<IClassName> {
	size?: 'md' | 'full' | 'disabled'
}
