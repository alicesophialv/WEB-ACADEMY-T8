import type { Product } from '@/app/types/product'

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001'
const FAVORITES_URL = `${API_URL}/favorites`

export async function getFavorites(): Promise<Product[]> {
  const response = await fetch(FAVORITES_URL)

  if (!response.ok) throw new Error('Erro ao buscar a lista de favoritos')

  return response.json()
}

export async function postFavorite(product: Product): Promise<Product> {
  const response = await fetch(FAVORITES_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(product)
  })

  if (!response.ok) throw new Error('Erro ao adicionar o produto aos favoritos')

  return response.json()
}

export async function deleteFavorite(id: string): Promise<void> {
  const response = await fetch(`${FAVORITES_URL}/${id}`, { method: 'DELETE' })

  if (!response.ok) throw new Error('Erro ao remover o produto dos favoritos')
}
