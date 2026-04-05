import toast from 'react-hot-toast'

export const FAVORITE_ERROR = {
	LIMIT: () =>
		toast.error('Невозможно добавить больше 100 товаров в избранное.'),
}
