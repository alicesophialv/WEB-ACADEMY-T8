import { Product } from '../types/product'
import { favoriteApi } from './api'

export async function getFavorites(): Promise<Product[]> {
  const { data } = await favoriteApi.get<Product[]>('/favoritos')
  return data
}

export async function addFavorite(product: Product): Promise<Product> {
  const { data } = await favoriteApi.post<Product>('/favoritos', product)
  return data
}

export async function removeFavorite(id: string): Promise<void> {
  await favoriteApi.delete(`/favoritos/${id}`)
}
