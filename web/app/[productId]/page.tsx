/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react'
import { getProduct } from '../../lib/products';
import ProductView from '../../components/Product';
import BackToProduct from '../../components/BackToProduct';

export default async function Page({ params, searchParams }: { params: { productId: string }, searchParams: unknown }) {
  const { productId } = await params;

  const { cart } = await searchParams as any;

  console.log(cart)

  const product = await getProduct(productId);

  if (!product) {
    return <div>Product not found</div>;
  }
  return (
    <div>
      <ProductView product={product} />
      <BackToProduct />
    </div>
  )
}
