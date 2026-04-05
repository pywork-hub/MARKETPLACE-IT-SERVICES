import toast from 'react-hot-toast'

export const CART_ERROR = {
	LIMIT: () => toast.error('Невозможно добавить больше 50 товаров в корзину.'),
}
