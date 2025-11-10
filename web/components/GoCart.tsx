'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import React from 'react'
import { useCart } from '../app/hooks/cart';

export default function GoCart() {
  const searchParams = useSearchParams();
  const { getCartItems } = useCart();

  const itemCount = getCartItems().length;
  return (
    <div>
      <Link
        href={`/cart?${searchParams.toString()}`}
        className="mt-6 inline-block px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700">
        Go to Cart
      </Link>
      {itemCount > 0 && (
        <span className="ml-2 inline-block bg-red-600 text-white rounded-full px-3 py-1 text-sm font-semibold">
          {itemCount}
        </span>
      )}
    </div>
  )
}
