'use client'

import { useState } from 'react'
import { CartList } from '../components/CartList/CartList'
import { CartSummary } from '../components/CartSummary/CartSummary'
import { mockCartItems } from '../mocks/cartItems'
import { CartItemType } from '../types/cart'

export default function Cart() {
  const [cartItems, setCartItems] = useState<CartItemType[]>(mockCartItems)

  const removeItemFromCart = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id))
  }

  const qtdTotalItems = cartItems.reduce((total, item) => total + item.quantity, 0)
  const totalPurchase = cartItems.reduce((total, item) => total + item.price * item.quantity, 0)

  return (
    <main>
      <div className='container p-5'>
        <CartList cartItems={cartItems} removeItemFromCart={removeItemFromCart} />
        <CartSummary qtdTotalItems={qtdTotalItems} totalPurchase={totalPurchase} />
      </div>
    </main>
  )
}
