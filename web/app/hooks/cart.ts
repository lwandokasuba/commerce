'use client';

import { useRouter, useSearchParams, usePathname } from "next/navigation";

export const useCart = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const addToCart = (productId: string) => {
    const currentCart = searchParams.get('cart') || '';
    const parseCart = currentCart ? currentCart.split(',') : [];
    parseCart.push(productId);
    const newCart = parseCart.join(',');
    router.replace(`${pathname}?cart=${newCart}`);
  };

  const removeFromCart = (productId: string) => {
    const currentCart = searchParams.get('cart') || '';
    const parseCart = currentCart ? currentCart.split(',') : [];
    const updatedCart = parseCart.filter(id => id !== productId);
    const newCart = updatedCart.join(',');
    if (newCart === '') {
      router.replace(pathname);
      return;
    }
    router.replace(`${pathname}?cart=${newCart}`);
  };

  const getCartItems = () => {
    const currentCart = searchParams.get('cart') || '';
    return currentCart ? currentCart.split(',') : [];
  };

  return {
    addToCart,
    removeFromCart,
    getCartItems,
  };
}