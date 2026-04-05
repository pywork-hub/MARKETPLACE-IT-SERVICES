import Image from '@/components/common/image/Image'
import Link from 'next/link'
import type { FC } from 'react'
import styles from './Post.module.scss'

const Post: FC = () => {
	return (
		<li className={styles.post}>
			<Link className={styles.media} href="">
				<Image src="" width={} height={} alt="" decoding="" loading="" />
			</Link>
			<div className={styles.details}>
				<Link className={styles.rubric} href="">
					Accessories
				</Link>
				<h3 className={styles.heading}>Gift Ideas That Sparkle</h3>
				<p className={styles.description}>
					Jewelry has the remarkable ability to elevate any outfit, adding a
					touch of glamour and personality to your look. As we embrace a new
					season, it’s the perfect time to explore the latest jewelry trends
					that are capturing hearts and turning heads around the world. From
					statement pieces to delicate accents, here are the jewelry trends that
					are everywhere right now.
				</p>
				<Link className={styles.more} href="">
					Read More
				</Link>
			</div>
		</li>
	)
}

export default Post
