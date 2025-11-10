'use client'

import React from 'react'
import { useCart } from '../app/hooks/cart'
import { ProductType } from '../lib/products'

export function CartView({ products }: { products: ProductType[] }) {
  const { getCartItems, removeFromCart } = useCart()
  
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Shopping Cart</h1>
      <ul>
        {getCartItems().map((itemId) => (
          <li key={itemId} className="mb-2">
            <div className="flex items-center justify-between">
              <span>
                Product: {products.find(p => p.id === itemId)?.name || 'Unknown Product'}
            Price: ${products.find(p => p.id === itemId)?.price.toFixed(2) || '0.00'}
              </span>
              <button 
                className="px-2 py-1 bg-red-600 text-white rounded hover:bg-red-700"
                onClick={() => removeFromCart(itemId)}
              >
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
