import { AUTH_CONTENT_BASE } from '@/base/content/templates/auth/auth.base'
import Container from '@/components/common/container/Container'
import Loader from '@/components/elements/loader/Loader'
import GoogleIcon from '@/components/icons/GoogleIcon'
import KeyIcon from '@/components/icons/KeyIcon'
import UserPlusIcon from '@/components/icons/UserPlusIcon'
import XIcon from '@/components/icons/XIcon'
import { useGoogleAuth } from '@/hooks/api/server/auth/google/useGoogleAuth.hook'
import type { IAuth } from '@/shared/interfaces/components/templates/auth/auth.interface'
import type { FC } from 'react'
import Portal from '../portal/Portal'
import styles from './Auth.module.scss'
import AuthLogin from './login/AuthLogin'
import AuthRegister from './register/AuthRegister'
import AuthReset from './reset/AuthReset'

const Auth: FC<IAuth> = ({ type, setType, ref, buttonRef, toggle }) => {
	const { onGoogle, isLoading } = useGoogleAuth(toggle)

	const isRegister = type === 'REGISTER'
	const isLogin = type === 'LOGIN'

	return (
		<Portal>
			<Container className={styles.overlay} size="full">
				<div ref={ref} className={styles.popup}>
					<button
						type="button"
						ref={buttonRef}
						className={styles.close}
						onClick={toggle}
					>
						<XIcon />
					</button>
					<div className={styles.box}>
						<div className={styles.head}>
							<h4 className={styles.heading}>
								{AUTH_CONTENT_BASE[type].HEADING}
							</h4>
							<p className={styles.description}>
								{AUTH_CONTENT_BASE[type].DESCRIPTION}
							</p>
						</div>
						{isLogin ? (
							<AuthLogin closeForm={toggle} />
						) : isRegister ? (
							<AuthRegister closeForm={toggle} />
						) : (
							<AuthReset closeForm={toggle} />
						)}
						{isLogin && (
							<button
								type="button"
								className={styles.forgot}
								onClick={() => setType('RESET')}
							>
								{AUTH_CONTENT_BASE.LOGIN.RESET}
							</button>
						)}
						<div className={styles.line}>
							<span>{AUTH_CONTENT_BASE.GENERAL.SEPARATOR}</span>
						</div>
						{isLoading ? (
							<div className={styles.google}>
								<Loader className={styles.loader} />
							</div>
						) : (
							<button
								type="button"
								className={styles.google}
								onClick={onGoogle}
							>
								<GoogleIcon />
								<span>{AUTH_CONTENT_BASE.GENERAL.GOOGLE}</span>
							</button>
						)}
						<button
							type="button"
							className={styles.change}
							onClick={() => setType(isLogin ? 'REGISTER' : 'LOGIN')}
						>
							{isLogin ? (
								<>
									<UserPlusIcon />
									<span>{AUTH_CONTENT_BASE.GENERAL.REGISTER}</span>
								</>
							) : (
								<>
									<KeyIcon />
									<span>{AUTH_CONTENT_BASE.GENERAL.LOGIN}</span>
								</>
							)}
						</button>
						<p className={styles.policy}>{AUTH_CONTENT_BASE.GENERAL.POLICY}</p>
					</div>
				</div>
			</Container>
		</Portal>
	)
}

export default Auth
