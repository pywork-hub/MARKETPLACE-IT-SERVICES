import toast from 'react-hot-toast'

export const AUTH_SUCCESS = {
	VERIFY: {
		EMAIL: () =>
			toast.success(
				'We have sent a verification code to the specified email address.'
			),
	},
	LOGIN: () => toast.success('You have successfully signed in.'),
	REGISTER: () =>
		toast.success('Registration completed successfully. Welcome!'),
	RESET: () =>
		toast.success('Password has been successfully reset. You can now log in.'),
}
