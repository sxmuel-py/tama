"use client";

import { useMemo, useState } from "react";
import { BottomCta } from "@/components/bottom-cta";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { MenuShowcase } from "@/components/menu-showcase";
import { Navbar } from "@/components/navbar";
import { categories, products } from "@/constants/site";

type CartState = Record<string, number>;

export function HomeDemo() {
  const [activeCategory, setActiveCategory] = useState<string>(categories[0]?.id ?? "ewa");
  const [cart, setCart] = useState<CartState>({
    "ewa-classic": 1,
    "ewa-plantain": 2,
  });
  const [bulkMode, setBulkMode] = useState(false);

  const filteredProducts = useMemo(() => {
    if (activeCategory === "all") {
      return products;
    }

    return products.filter((product) => product.categoryId === activeCategory);
  }, [activeCategory]);

  const cartCount = useMemo(
    () => Object.values(cart).reduce((total, quantity) => total + quantity, 0),
    [cart],
  );

  const subtotal = useMemo(
    () =>
      products.reduce(
        (total, product) => total + product.amount * (cart[product.id] ?? 0),
        0,
      ),
    [cart],
  );

  const addToCart = (productId: string) => {
    setCart((current) => ({
      ...current,
      [productId]: (current[productId] ?? 0) + 1,
    }));
  };

  const decreaseQuantity = (productId: string) => {
    setCart((current) => {
      const nextQuantity = (current[productId] ?? 0) - 1;

      if (nextQuantity <= 0) {
        const { [productId]: _removed, ...rest } = current;
        return rest;
      }

      return {
        ...current,
        [productId]: nextQuantity,
      };
    });
  };

  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <Navbar cartCount={cartCount} />
      <div className="mx-auto flex w-full max-w-7xl flex-col px-0 pb-0 pt-0">
        <Hero />
        <MenuShowcase
          activeCategory={activeCategory}
          bulkMode={bulkMode}
          cart={cart}
          cartCount={cartCount}
          filteredProducts={filteredProducts}
          onAddToCart={addToCart}
          onBulkOrder={() => setBulkMode(true)}
          onCategoryChange={setActiveCategory}
          onDecreaseQuantity={decreaseQuantity}
          setBulkMode={setBulkMode}
          subtotal={subtotal}
        />
        <BottomCta />
      </div>
      <Footer />
    </main>
  );
}
