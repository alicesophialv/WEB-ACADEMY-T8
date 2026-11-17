'use client'

import { createContext, useState } from 'react'
import type { Product } from '@/app/types/product'

interface IFavoritesContext {
  favorites: Product[]
  setFavorites: React.Dispatch<React.SetStateAction<Product[]>>
}

export const FavoritesContext = createContext<IFavoritesContext>({
  favorites: [],
  setFavorites: () => {}
})

interface FavoritesProviderProps {
  children: React.ReactNode
}

export function FavoritesProvider({ children }: FavoritesProviderProps) {
  const [favorites, setFavorites] = useState<Product[]>([])

  return (
    <FavoritesContext.Provider value={{ favorites, setFavorites }}>
      {children}
    </FavoritesContext.Provider>
  )
}
