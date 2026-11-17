import { Product } from '../../types/product'
import { FavoriteItem } from '../FavoriteItem/FavoriteItem'

interface FavoriteListProps {
  favorites: Product[]
  removeFromFavorites: (id: string) => void
  isRemoving: boolean
}

export function FavoriteList({ favorites, removeFromFavorites, isRemoving }: FavoriteListProps) {
  return (
    <div className='table-responsive'>
      <table className='table'>
        <thead>
          <tr>
            <th>Produto</th>
            <th>Valor</th>
            <th>Opções</th>
          </tr>
        </thead>
        <tbody>
          {favorites.map((product) => (
            <FavoriteItem
              key={product.id}
              product={product}
              removeFromFavorites={removeFromFavorites}
              isRemoving={isRemoving}
            />
          ))}
        </tbody>
      </table>

      {favorites.length === 0 && (
        <p className='text-secondary mb-0'>Você ainda não tem produtos favoritos.</p>
      )}
    </div>
  )
}
