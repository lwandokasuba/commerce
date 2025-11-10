'use client'

import Link from 'next/link';
import { useSearchParams } from 'next/navigation'
import React from 'react'

export default function BackToProduct() {
  const searchParams = useSearchParams();
  return (
    <Link 
    href={searchParams.get('cart') ? `/?${searchParams.toString()}` : '/'}
    className="mt-6 inline-block px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700">
        Back to products page
      </Link>
  )
}
