'use client';

import { useState } from 'react';
import { Check, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/components/cart/CartProvider';
import type { ProductCardData } from '@/components/product/ProductCard';

export default function AddToCartButton({
  product,
  className,
}: {
  product: ProductCardData;
  className?: string;
}) {
  const { addItem, isReady } = useCart();
  const [wasAdded, setWasAdded] = useState(false);

  return (
    <Button
      type="button"
      disabled={!isReady}
      className={className}
      onClick={() => {
        addItem(product);
        setWasAdded(true);
      }}
    >
      {wasAdded ? (
        <Check aria-hidden="true" className="size-4" />
      ) : (
        <ShoppingBag aria-hidden="true" className="size-4" />
      )}
      {wasAdded ? 'به سبد اضافه شد' : 'افزودن به سبد'}
    </Button>
  );
}
