import { Product } from '../types/product'
import { productsApi } from './api'

export async function getProducts(): Promise<Product[]> {
  const { data } = await productsApi.get<Product[]>('/produto')
  return data
}

export async function getProductDetails(productName: string): Promise<Product> {
  const { data } = await productsApi.get<Product>(`/produto/${productName}`)
  return data
}
