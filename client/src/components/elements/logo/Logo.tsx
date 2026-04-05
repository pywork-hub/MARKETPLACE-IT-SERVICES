import logoImage from '@/assets/images/logo.webp'
import { BRAND_NAME } from '@/base/global/global.base'
import { PUBLIC_ROUTE } from '@/base/route/route.base'
import Image from '@/components/common/image/Image'
import type { ILogo } from '@/shared/interfaces/components/elements/logo/logo.interface'
import Link from 'next/link'
import type { FC } from 'react'

const Logo: FC<ILogo> = ({ className, ...image }) => {
	return (
		<Link className={className} href={PUBLIC_ROUTE.HOME}>
			<Image src={logoImage.src} {...image} alt={BRAND_NAME} />
		</Link>
	)
}

export default Logo
