import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Link } from "@tanstack/react-router";
import { useCart, formatPrice } from "@/lib/cart";
import type { Product } from "@/lib/products";
import { Star } from "lucide-react";

export function QuickView({
  product,
  open,
  onOpenChange,
}: {
  product: Product;
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const { add } = useCart();
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl p-0 overflow-hidden">
        <DialogTitle className="sr-only">{product.title}</DialogTitle>
        <div className="grid md:grid-cols-2">
          <div className="bg-secondary aspect-square">
            <img src={product.image} alt={product.title} className="h-full w-full object-cover" />
          </div>
          <div className="p-8 flex flex-col">
            <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">{product.brand}</p>
            <h3 className="mt-1 font-serif text-2xl">{product.title}</h3>
            <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
              <Star className="h-3.5 w-3.5 fill-[var(--gold)] text-[var(--gold)]" />
              {product.rating} · {product.reviews} reviews
            </div>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{product.description}</p>
            <div className="mt-6 flex items-baseline gap-3">
              <span className="text-2xl font-semibold">{formatPrice(product.price)}</span>
              {product.oldPrice && (
                <span className="text-sm text-muted-foreground line-through">
                  {formatPrice(product.oldPrice)}
                </span>
              )}
            </div>
            <div className="mt-auto pt-6 flex gap-2">
              <button
                onClick={() => {
                  add(product.id);
                  onOpenChange(false);
                }}
                className="flex-1 h-11 rounded-full bg-foreground text-background text-sm font-medium hover:bg-foreground/90"
              >
                Add to Cart
              </button>
              <Link
                to="/product/$id"
                params={{ id: product.id }}
                onClick={() => onOpenChange(false)}
                className="h-11 px-5 grid place-items-center rounded-full border border-border text-sm hover:border-foreground"
              >
                Details
              </Link>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
