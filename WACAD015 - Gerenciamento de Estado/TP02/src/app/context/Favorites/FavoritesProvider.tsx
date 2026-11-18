'use client'

import { createContext } from 'react'
import { calculateDiscountedPrice } from '@/app/helpers'
import type { Product } from '@/app/types/product'
import { useFavorites } from './useFavorites'

interface IFavoritesContext {
  favorites: Product[]
  totalFavoritesValue: number
  isAddFavoritePending: boolean
  isRemoveFavoritePending: boolean
  addFavorite: (product: Product) => void
  removeFavorite: (id: string) => void
  checkIsFavorite: (id: string) => boolean
}

export const FavoritesContext = createContext<IFavoritesContext | null>(null)

interface FavoritesProviderProps {
  children: React.ReactNode
}

export function FavoritesProvider({ children }: FavoritesProviderProps) {
  const {
    favorites,
    addFavorite,
    removeFavorite,
    isAddFavoritePending,
    isRemoveFavoritePending
  } = useFavorites()

  const checkIsFavorite = (id: string) =>
    favorites.some((item) => item.id === id)

  const totalFavoritesValue = favorites.reduce(
    (acc, product) =>
      acc + calculateDiscountedPrice(Number(product.preco), product.desconto),
    0
  )

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        totalFavoritesValue,
        isAddFavoritePending,
        isRemoveFavoritePending,
        addFavorite,
        removeFavorite,
        checkIsFavorite
      }}
    >
      {children}
    </FavoritesContext.Provider>
  )
}
