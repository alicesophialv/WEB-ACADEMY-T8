import { useMutation, useQuery } from '@tanstack/react-query'
import {
  deleteFavorite,
  getFavorites,
  postFavorite
} from '@/app/services/favorites'

export const FAVORITES_QUERY_KEY = ['favoritesList']

export function useFavorites() {
  const { data, refetch } = useQuery({
    queryKey: FAVORITES_QUERY_KEY,
    queryFn: () => getFavorites()
  })

  const { mutate: addFavorite, isPending: isAddFavoritePending } = useMutation({
    mutationFn: postFavorite,
    onSuccess: () => refetch(),
    onError: (error) => alert(error.message)
  })

  const { mutate: removeFavorite, isPending: isRemoveFavoritePending } =
    useMutation({
      mutationFn: deleteFavorite,
      onSuccess: () => refetch(),
      onError: (error) => alert(error.message)
    })

  return {
    favorites: data || [],
    addFavorite,
    removeFavorite,
    isAddFavoritePending,
    isRemoveFavoritePending
  }
}
