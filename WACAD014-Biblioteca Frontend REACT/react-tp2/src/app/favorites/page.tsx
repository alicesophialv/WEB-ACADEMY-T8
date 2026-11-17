'use client'

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'react-toastify'
import { FavoriteList } from '../components/FavoriteList/FavoriteList'
import { getFavorites, removeFavorite } from '../services/favorites'

export default function Favorites() {
  const queryClient = useQueryClient()

  const { data: favorites, isLoading, isError } = useQuery({
    queryKey: ['favorites'],
    queryFn: getFavorites,
  })

  const { mutate: removeFromFavorites, isPending } = useMutation({
    mutationFn: removeFavorite,
    onSuccess: () => {
      toast.success('Produto removido dos favoritos.')
      queryClient.invalidateQueries({ queryKey: ['favorites'] })
    },
    onError: () => {
      toast.error('Não foi possível remover o produto.')
    },
  })

  return (
    <main>
      <div className='container p-5'>
        <div className='card mb-4 border-0 shadow-sm rounded-4'>
          <div className='card-body'>
            <h5 className='card-title mb-4 fw-semibold'>Produtos Favoritos</h5>

            {isLoading && (
              <div className='d-flex align-items-center gap-2'>
                <div className='spinner-border spinner-border-sm text-primary' role='status'></div>
                <span>Carregando favoritos...</span>
              </div>
            )}

            {isError && (
              <div className='alert alert-danger mb-0'>Erro ao carregar os produtos favoritos.</div>
            )}

            {favorites && (
              <FavoriteList
                favorites={favorites}
                removeFromFavorites={removeFromFavorites}
                isRemoving={isPending}
              />
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
