'use client'

import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { CartSummary } from './components/CartSummary/CartSummary'
import { ProductList } from './components/ProductList/ProductList'
import { getProducts } from './services/products'
import { Product } from './types/product'

export default function Products() {
  const [qtdTotalItems, setQtdTotalItems] = useState<number>(0)
  const [totalPurchase, setTotalPurchase] = useState<number>(0)

  const { data: products, isLoading, isError } = useQuery({
    queryKey: ['products'],
    queryFn: getProducts,
  })

  const addToCart = (product: Product) => {
    setQtdTotalItems((prev) => prev + 1)
    setTotalPurchase((prev) => prev + Number(product.preco))
  }

  return (
    <main>
      <div className='container p-5'>
        <CartSummary qtdTotalItems={qtdTotalItems} totalPurchase={totalPurchase} />

        {isLoading && (
          <div className='d-flex align-items-center gap-2'>
            <div className='spinner-border spinner-border-sm text-primary' role='status'></div>
            <span>Carregando produtos...</span>
          </div>
        )}

        {isError && <div className='alert alert-danger'>Erro ao carregar os produtos.</div>}

        {products && <ProductList products={products} addToCart={addToCart} />}
      </div>
    </main>
  )
}
