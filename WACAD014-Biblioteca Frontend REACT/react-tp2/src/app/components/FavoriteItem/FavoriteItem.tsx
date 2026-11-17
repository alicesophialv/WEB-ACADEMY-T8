import { Product } from '../../types/product'

interface FavoriteItemProps {
  product: Product
  removeFromFavorites: (id: string) => void
  isRemoving: boolean
}

export function FavoriteItem({ product, removeFromFavorites, isRemoving }: FavoriteItemProps) {
  return (
    <tr>
      <td>{product.nome}</td>
      <td>R$ {product.preco}</td>
      <td>
        <button
          className='btn btn-danger btn-sm'
          disabled={isRemoving}
          onClick={() => removeFromFavorites(product.id)}
        >
          Remover
        </button>
      </td>
    </tr>
  )
}
