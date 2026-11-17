import { CartItemType } from '../../types/cart'

interface CartItemProps {
  cartItem: CartItemType
  removeItemFromCart: (id: string) => void
}

export function CartItem({ cartItem, removeItemFromCart }: CartItemProps) {
  const getProductTotal = (price: number, quantity: number): number =>
    price * quantity

  return (
    <tr>
      <td>{cartItem.name}</td>
      <td>R$ {cartItem.price.toFixed(2)}</td>
      <td>{cartItem.quantity}</td>

      <td>R$ {getProductTotal(cartItem.price, cartItem.quantity).toFixed(2)}</td>
      <td>
        <button
          className='btn btn-danger btn-sm'
          onClick={() => removeItemFromCart(cartItem.id)}
        >
          Remover
        </button>
      </td>
    </tr>
  )
}
