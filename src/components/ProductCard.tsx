import { Link } from "@tanstack/react-router";
import { Heart, ShoppingBag, Eye, Star } from "lucide-react";
import { useState } from "react";
import { useCart, formatPrice } from "@/lib/cart";
import type { Product } from "@/lib/products";
import { QuickView } from "./QuickView";

export function ProductCard({ product }: { product: Product }) {
  const { add, toggleWish, wishlist } = useCart();
  const [quick, setQuick] = useState(false);
  const wished = wishlist.includes(product.id);

  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : 0;

  const badgeMap = {
    new: { text: "NEW", cls: "bg-foreground text-background" },
    sale: { text: `-${discount}%`, cls: "bg-destructive text-destructive-foreground" },
    best: { text: "BESTSELLER", cls: "bg-[var(--gold)] text-[var(--gold-foreground)]" },
    limited: { text: "LIMITED", cls: "bg-[var(--ink)] text-[var(--gold)]" },
  } as const;

  const badge = product.badge ? badgeMap[product.badge] : null;

  return (
    <>
      <div className="group relative">
        <div className="relative aspect-square overflow-hidden rounded-2xl bg-secondary">
          <Link to="/product/$id" params={{ id: product.id }} className="block h-full w-full">
            <img
              src={product.image}
              alt={product.title}
              loading="lazy"
              width={800}
              height={800}
              className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
            />
          </Link>

          {badge && (
            <span
              className={`absolute top-4 left-4 text-[10px] tracking-[0.15em] font-medium px-2.5 py-1 rounded-full ${badge.cls}`}
            >
              {badge.text}
            </span>
          )}

          <button
            onClick={() => toggleWish(product.id)}
            className={`absolute top-4 right-4 h-9 w-9 grid place-items-center rounded-full backdrop-blur transition ${
              wished ? "bg-foreground text-background" : "bg-background/80 hover:bg-background"
            }`}
            aria-label="Wishlist"
          >
            <Heart className={`h-4 w-4 ${wished ? "fill-current" : ""}`} />
          </button>

          <div className="absolute inset-x-4 bottom-4 flex gap-2 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
            <button
              onClick={() => add(product.id)}
              className="flex-1 h-10 rounded-full bg-foreground text-background text-xs font-medium tracking-wide flex items-center justify-center gap-2 hover:bg-foreground/90"
            >
              <ShoppingBag className="h-3.5 w-3.5" /> Add to Cart
            </button>
            <button
              onClick={() => setQuick(true)}
              className="h-10 w-10 grid place-items-center rounded-full bg-background hover:bg-muted"
              aria-label="Quick view"
            >
              <Eye className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-4 px-1">
          <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{product.brand}</p>
          <Link
            to="/product/$id"
            params={{ id: product.id }}
            className="mt-1 block font-serif text-lg leading-snug hover:text-[var(--gold)] transition"
          >
            {product.title}
          </Link>
          <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
            <Star className="h-3.5 w-3.5 fill-[var(--gold)] text-[var(--gold)]" />
            <span>{product.rating}</span>
            <span>·</span>
            <span>{product.reviews} reviews</span>
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-base font-semibold">{formatPrice(product.price)}</span>
            {product.oldPrice && (
              <span className="text-sm text-muted-foreground line-through">
                {formatPrice(product.oldPrice)}
              </span>
            )}
          </div>
        </div>
      </div>
      <QuickView product={product} open={quick} onOpenChange={setQuick} />
    </>
  );
}
