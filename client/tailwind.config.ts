import type { Config } from 'tailwindcss'
import plugin from 'tailwindcss/plugin'

export default {
	content: ['./src/**/*.{js,ts,jsx,tsx}', './src/**/*.{css,scss}'],
	theme: {
		colors: {
			transparent: 'transparent',
			black: '#000000',
			white: '#ffffff',
			blue: '#135DFB',
		},
		fontFamily: {
			inter: ['var(--font-inter), sans-serif'],
		},
		lineHeight: {
			none: '1',
			sm: '1.3',
			md: '1.6',
			lg: '1.8',
			xl: '2.1',
		},
		zIndex: {
			'0': '0',
			'1': '1',
			'2': '2',
			'3': '3',
		},
		keyframes: {
			fade: {
				from: {
					opacity: '0',
				},
				to: {
					opacity: '1',
				},
			},
			scroll: {
				from: { transform: 'translateX(0)' },
				to: { transform: 'translateX(-100%)' },
			},
			spin: {
				from: {
					transform: 'rotate(0deg)',
				},
				to: {
					transform: 'rotate(-1turn)',
				},
			},
			slideFromBottom: {
				from: { transform: 'translateY(100%)' },
				to: { transform: 'translateY(0)' },
			},
			slideFromRight: {
				from: { transform: 'translateX(100%)' },
				to: { transform: 'translateX(0)' },
			},
		},
		animation: {
			fade: 'fade 300ms ease-in-out forwards',
			spin: 'spin 1.1s linear infinite',
			scroll: 'scroll 30s linear infinite',
			slideFromBottom: 'slideFromBottom 300ms ease-in-out forwards',
			slideFromRight: 'slideFromRight 300ms ease-in-out forwards',
		},
		extend: {
			transitionTimingFunction: {
				DEFAULT: 'ease-out',
			},
			transitionDuration: {
				DEFAULT: '250ms',
			},
		},
	},
	plugins: [
		plugin(
			({
				addComponents,
				theme,
				addUtilities,
			}: {
				addUtilities: Function
				addComponents: Function
				theme: Function
			}) => {
				addComponents({
					'.btn-blue': {
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						backgroundColor: theme('colors.blue'),
						color: theme('colors.white'),
						transition: 'background-color 250ms ease-out',

						'&:hover': {
							backgroundColor: '#0034ff',
						},
					},

					'.btn-blue-outline': {
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						borderColor: theme('colors.blue'),
						transition: 'background-color 250ms ease-out, color 250ms ease-out',

						'&:hover': {
							backgroundColor: theme('colors.blue'),
							color: theme('colors.white'),
						},
					},

					'.btn-gray-outline': {
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						borderColor: '#ececec',
						transition: 'background-color 250ms ease-out, color 250ms ease-out',

						'&:hover': {
							backgroundColor: theme('colors.blue'),
							color: theme('colors.white'),
						},
					},
				})

				addUtilities({
					'.image-like-bg': {
						position: 'absolute',
						top: '0',
						bottom: '0',
						left: '0',
						right: '0',
						width: '100%',
						height: '100%',
						objectPosition: 'center',
						objectFit: 'cover',
						pointerEvents: 'none',
						borderRadius: 'inherit',
					},

					'.text-ellipsis': {
						maxWidth: '100%',
						display: 'block',
						overflow: 'hidden',
						whiteSpace: 'nowrap',
					},
				})
			}
		),
	],
} satisfies Config
