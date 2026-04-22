import Image from "next/image";
import { Minus, Plus, ShoppingCart } from "lucide-react";
import type { Product } from "@/constants/site";

type ProductCardProps = {
  product: Product;
  quantity: number;
  onAddToCart: (productId: string) => void;
  onDecreaseQuantity: (productId: string) => void;
};

export function ProductCard({
  product,
  quantity,
  onAddToCart,
  onDecreaseQuantity,
}: ProductCardProps) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-white/10 bg-[#1b1b18] shadow-[0_14px_28px_rgba(0,0,0,0.32)]">
      <div className="relative h-40 overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
      <div className="space-y-4 p-4">
        <div className="space-y-2">
          <h3 className="font-display text-[1.45rem] font-bold text-white">
            {product.name}
          </h3>
          <p className="text-sm leading-6 text-white/55">{product.description}</p>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-[2rem] font-black text-[#ff6a00]">{product.price}</p>
          {quantity > 0 ? (
            <div className="flex items-center gap-2 rounded-lg bg-[#ff6a00] px-2 py-2 text-black">
              <button
                type="button"
                className="grid h-8 w-8 place-items-center rounded-md bg-black/15 text-white"
                aria-label={`Remove one ${product.name}`}
                onClick={() => onDecreaseQuantity(product.id)}
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="min-w-6 text-center text-sm font-semibold text-black">
                {quantity}
              </span>
              <button
                type="button"
                className="grid h-8 w-8 place-items-center rounded-md bg-black/15 text-white"
                aria-label={`Add one ${product.name}`}
                onClick={() => onAddToCart(product.id)}
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-[#ff6a00] text-black"
              aria-label={`Add ${product.name} to cart`}
              onClick={() => onAddToCart(product.id)}
            >
              <ShoppingCart className="h-5 w-5" />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
