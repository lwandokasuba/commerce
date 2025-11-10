'use client'

import React from 'react'
import Image from "next/image";
import Link from 'next/link';
import { ProductType } from '../lib/products'
import { useSearchParams } from 'next/navigation';
import { useCart } from '../app/hooks/cart';

export default function ProductView({ product }: { product: ProductType }) {
  const searchParams = useSearchParams();
  const { addToCart, getCartItems } = useCart()

  const disabled = getCartItems().includes(product?.id);

  return (
    <div className="flex flex-col items-center space-y-4 p-4 border border-gray-200 rounded-lg shadow-md">
      <Image
        src={product?.imageUrl}
        alt={product?.name}
        width={300}
        height={300}
      />
      <div className="text-center">
        <h2 className="text-xl font-semibold">{product?.name}</h2>
        <p className="text-gray-600">{product?.description}</p>
        <p className="text-lg font-bold mt-2">${product?.price.toFixed(2)}</p>
        <Link
         href={`/${product?.id}?${searchParams.toString()}`}
        className="mt-2 inline-block px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          View Details
        </Link>
        <button disabled={disabled} className={`mt-2 ml-2 inline-block px-4 py-2 ${disabled ? 'bg-gray-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700'} text-white rounded`}
          onClick={() => addToCart(product?.id)}
        >
          Add to Cart
        </button>
      </div>
    </div>
  )
}
