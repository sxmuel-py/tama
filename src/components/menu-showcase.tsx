"use client";

import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  CircleArrowRight,
  MapPin,
  Receipt,
  ShoppingBag,
  ShieldCheck,
  Sparkles,
  Timer,
} from "lucide-react";
import { benefits, categories, products } from "@/constants/site";
import { ProductCard } from "@/components/product-card";

type MenuShowcaseProps = {
  activeCategory: string;
  bulkMode: boolean;
  cart: Record<string, number>;
  cartCount: number;
  filteredProducts: typeof products;
  onAddToCart: (productId: string) => void;
  onBulkOrder: () => void;
  onCategoryChange: (categoryId: string) => void;
  onDecreaseQuantity: (productId: string) => void;
  setBulkMode: (value: boolean) => void;
  subtotal: number;
};

function formatNaira(value: number) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(value);
}

const footerIcons = [Timer, MapPin, ShieldCheck, CheckCircle2];

export function MenuShowcase({
  activeCategory,
  bulkMode,
  cart,
  cartCount,
  filteredProducts,
  onAddToCart,
  onBulkOrder,
  onCategoryChange,
  onDecreaseQuantity,
  setBulkMode,
  subtotal,
}: MenuShowcaseProps) {
  const deliveryFee = cartCount > 0 ? 1500 : 0;
  const total = subtotal + deliveryFee;

  return (
    <section id="menu" className="section-noise soft-pattern relative border-b border-white/8">
      <div className="mx-auto max-w-7xl px-5 py-6 md:px-6 lg:px-8">
        <div className="grid gap-8 xl:grid-cols-[0.95fr_1fr_0.62fr]">
          <div className="space-y-6">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.08em] text-[#ff7d1f]">
                Our Menu
              </p>
              <h2 className="mt-3 max-w-sm font-display text-5xl font-bold leading-[1.02] text-white">
                What would you like to order today?
              </h2>
            </div>

            <div className="flex flex-wrap gap-4">
              {categories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => onCategoryChange(category.id)}
                  className="flex flex-col items-center gap-3 text-center"
                >
                  <div
                    className={`relative h-[5.25rem] w-[5.25rem] overflow-hidden rounded-full border-2 p-1 transition ${
                      activeCategory === category.id
                        ? "border-[#ff7d1f]"
                        : "border-white/12"
                    }`}
                  >
                    <div className="relative h-full w-full overflow-hidden rounded-full">
                      <Image
                        src={category.image}
                        alt={category.label}
                        fill
                        className="object-cover"
                        sizes="84px"
                      />
                    </div>
                  </div>
                  <div>
                    <p className="text-[0.95rem] font-semibold text-white">
                      {category.label}
                    </p>
                    {activeCategory === category.id ? (
                      <span className="mt-2 block h-0.5 w-10 rounded-full bg-[#ff7d1f]" />
                    ) : null}
                  </div>
                </button>
              ))}
            </div>

            <div
              id="bulk-order"
              className="grid overflow-hidden rounded-2xl border border-white/10 bg-[linear-gradient(90deg,rgba(16,16,16,0.96)_0%,rgba(16,16,16,0.96)_38%,rgba(25,18,14,0.72)_100%)] md:grid-cols-[0.9fr_1.1fr]"
            >
              <div className="p-6">
                <p className="text-4xl font-black uppercase tracking-tight text-yellow-400">
                  Bulk Order?
                </p>
                <p className="mt-3 max-w-xs text-lg leading-8 text-white/76">
                  We cater for offices, events, parties & more.
                </p>
                <button
                  type="button"
                  onClick={onBulkOrder}
                  className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#ff6a00] px-6 py-3 text-base font-bold text-white"
                >
                  Order in Bulk
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
              <div className="relative min-h-[220px]">
                <Image
                  src="/images/ewa/ewa-agoyin-beef-plantain.jpg"
                  alt="Bulk catering tray"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 32vw"
                />
              </div>
            </div>
          </div>

          <div className="space-y-5">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.08em] text-[#ff7d1f]">
                  Popular Picks
                </p>
                <h2 className="mt-3 font-display text-5xl font-bold text-white">
                  Customer favorites
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onCategoryChange("all")}
                className="inline-flex items-center gap-2 rounded-md border border-white/18 px-5 py-3 text-sm font-medium text-white"
              >
                View all
                <CircleArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="grid gap-4 lg:grid-cols-2 2xl:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  quantity={cart[product.id] ?? 0}
                  onAddToCart={onAddToCart}
                  onDecreaseQuantity={onDecreaseQuantity}
                />
              ))}
            </div>

            <div
              id="cart"
              className="rounded-2xl border border-orange-400/16 bg-[linear-gradient(180deg,rgba(102,13,14,0.28),rgba(17,17,17,0.98))] p-5"
            >
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                  <div className="flex items-center gap-2 text-orange-200">
                    <Receipt className="h-4 w-4" />
                    <p className="text-sm font-semibold uppercase tracking-[0.18em]">
                      Demo order summary
                    </p>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-white/70">
                    {cartCount > 0
                      ? `${cartCount} item${cartCount > 1 ? "s" : ""} in cart.`
                      : "Add menu items to simulate a realistic ordering flow."}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-white/72">
                      Subtotal: {formatNaira(subtotal)}
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-white/72">
                      Delivery: {formatNaira(deliveryFee)}
                    </span>
                    {bulkMode ? (
                      <button
                        type="button"
                        onClick={() => setBulkMode(false)}
                        className="rounded-full border border-orange-400/25 bg-orange-500/10 px-4 py-2 text-xs font-semibold text-orange-200"
                      >
                        Bulk request added
                      </button>
                    ) : null}
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-xl border border-white/10 bg-black/30 px-4 py-4">
                  <div>
                    <p className="text-sm text-white/56">Estimated total</p>
                    <p className="font-display text-3xl font-bold text-white">
                      {formatNaira(total)}
                    </p>
                  </div>
                  <a
                    href="https://wa.me/2348000000000?text=Hi%20Tama%20Edibles%2C%20I%20want%20to%20complete%20my%20order."
                    className="inline-flex items-center gap-2 rounded-md bg-[#ff6a00] px-5 py-3 text-sm font-bold text-white"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    Checkout Demo
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div id="why-us" className="space-y-7">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.08em] text-[#ff7d1f]">
                Why Choose Us
              </p>
              <h2 className="mt-3 max-w-xs font-display text-5xl font-bold leading-[1.04] text-white">
                We serve the best so you can be the best.
              </h2>
            </div>

            <div className="space-y-5">
              {benefits.map((benefit) => (
                <div key={benefit.title} className="flex items-start gap-4">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(180deg,#85080b,#760406)] text-yellow-400 shadow-[0_12px_26px_rgba(95,7,9,0.4)]">
                    <benefit.icon className="h-7 w-7" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">{benefit.title}</h3>
                    <p className="mt-1 text-base leading-7 text-white/66">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-orange-400/16 bg-[linear-gradient(180deg,rgba(79,10,12,0.92),rgba(17,17,17,0.98))] p-5">
              <div className="flex items-center gap-3 text-orange-200">
                <Sparkles className="h-5 w-5" />
                <p className="text-sm font-semibold uppercase tracking-[0.2em]">
                  Trusted by 500+ happy customers
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-4 border-t border-white/8 pt-5 md:grid-cols-2 xl:grid-cols-4">
          {[
            "7AM - 9PM",
            "Lagos Based",
            "Safe Packaging",
            "100% Satisfaction",
          ].map((title, index) => {
            const Icon = footerIcons[index];

            return (
              <div key={title} className="flex items-center gap-4 rounded-2xl bg-[#6f0a0d] px-5 py-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full text-yellow-400">
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xl font-bold text-white">{title}</p>
                  <p className="text-base text-white/85">
                    {index === 0 && "Everyday"}
                    {index === 1 && "We deliver fast"}
                    {index === 2 && "Your food is secure"}
                    {index === 3 && "We care about you"}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
