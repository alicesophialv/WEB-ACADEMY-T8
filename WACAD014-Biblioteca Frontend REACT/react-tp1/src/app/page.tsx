'use client'

import { useState } from 'react'
import { CartSummary } from './components/CartSummary/CartSummary'
import { ProductList } from './components/ProductList/ProductList'
import { mockProducts } from './mocks/products'
import { Product } from './types/product'

export default function Products() {
  const [qtdTotalItems, setQtdTotalItems] = useState<number>(0)
  const [totalPurchase, setTotalPurchase] = useState<number>(0)

  const addToCart = (product: Product) => {
    setQtdTotalItems((prev) => prev + 1)
    setTotalPurchase((prev) => prev + Number(product.preco))
  }

  return (
    <main>
      <div className='container p-5'>
        <CartSummary qtdTotalItems={qtdTotalItems} totalPurchase={totalPurchase} />
        <ProductList products={mockProducts} addToCart={addToCart} />
      </div>
    </main>
  )
}
