import Container from '@/components/common/container/Container'
import SearchIcon from '@/components/icons/SearchIcon'
import XIcon from '@/components/icons/XIcon'
import { useSearch } from '@/hooks/components/elements/search/useSearch.hook'
import type { ISearch } from '@/shared/interfaces/components/elements/search/search.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import type { FC } from 'react'
import styles from './Search.module.scss'

const Search: FC<ISearch> = ({ className, toggleClassName }) => {
	const { outside, searchTerm, onChange, onEnter } = useSearch()

	return (
		<>
			<button
				ref={outside.buttonRef}
				className={toggleClassName}
				onClick={outside.toggle}
			>
				<SearchIcon />
			</button>
			{outside.isShow && (
				<Container
					ref={outside.ref}
					className={formatClassName([styles.search, className])}
				>
					<input
						className={styles.input}
						placeholder="Поиск..."
						value={searchTerm}
						onChange={onChange}
						onKeyUp={onEnter}
						onKeyDown={onEnter}
					/>
					<button className={styles.close} onClick={outside.toggle}>
						<XIcon />
					</button>
				</Container>
			)}
		</>
	)
}

export default Search
