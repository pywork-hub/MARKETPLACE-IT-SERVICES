import ChevronDownIcon from '@/components/icons/ChevronDownIcon'
import type {
	IMenu,
	IMenuItem,
} from '@/shared/interfaces/components/elements/menu/menu.interface'
import Link from 'next/link'
import type { FC } from 'react'

const Menu: FC<IMenu> = ({
	className,
	submenuClassName,
	itemClassName,
	linkClassName,
	items,
}) => {
	const MenuItem: FC<{ item: IMenuItem }> = ({ item }) => {
		const hasSubmenu = !!item.submenu?.length

		return (
			<li className={itemClassName}>
				{item.link ? (
					<Link href={item.link} className={linkClassName}>
						<span>{item.label}</span>
						{hasSubmenu && (
							<>
								<ChevronDownIcon />
								<ul className={submenuClassName}>
									{item.submenu.map((subItem, index) => (
										<MenuItem key={index} item={subItem} />
									))}
								</ul>
							</>
						)}
					</Link>
				) : (
					<div className={linkClassName}>
						<span>{item.label}</span>
						{hasSubmenu && (
							<>
								<ChevronDownIcon />
								<ul className={submenuClassName}>
									{item.submenu.map((subItem, index) => (
										<MenuItem key={index} item={subItem} />
									))}
								</ul>
							</>
						)}
					</div>
				)}
			</li>
		)
	}

	return (
		<ul className={className}>
			{items.map((item: IMenuItem, index: number) => (
				<MenuItem key={index} item={item} />
			))}
		</ul>
	)
}

export default Menu
