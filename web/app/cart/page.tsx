import React from 'react'
import { getProducts } from '../../lib/products'
import { CartView } from '../../components/Cart'
import BackToProduct from '../../components/BackToProduct'


export default async function page() {
  const products = await getProducts()
  return (
    <div>
      <CartView products={products} />
      <BackToProduct />
    </div>
  )
}
