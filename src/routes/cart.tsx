import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { useCart, formatPrice } from "@/lib/cart";
import { Minus, Plus, X, ShoppingBag } from "lucide-react";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [{ title: "Cart — LuxeTime" }] }),
  component: CartPage,
});

function CartPage() {
  const { detailed, setQty, remove, subtotal, count } = useCart();
  const shipping = subtotal > 500 || subtotal === 0 ? 0 : 25;
  const tax = Math.round(subtotal * 0.08);
  const total = subtotal + shipping + tax;

  return (
    <Layout>
      <div className="container-luxe py-16">
        <h1 className="font-serif text-5xl">Your Cart</h1>
        <p className="text-muted-foreground mt-2">{count} {count === 1 ? "item" : "items"}</p>

        {detailed.length === 0 ? (
          <div className="mt-20 text-center">
            <ShoppingBag className="h-12 w-12 mx-auto text-muted-foreground" />
            <p className="mt-4 text-muted-foreground">Your cart is empty.</p>
            <Link to="/shop" className="mt-6 inline-block rounded-full bg-foreground text-background px-7 py-3 text-sm font-medium">
              Browse Watches
            </Link>
          </div>
        ) : (
          <div className="mt-12 grid lg:grid-cols-[1fr_380px] gap-12">
            <div className="space-y-6">
              {detailed.map(({ product, qty }) => (
                <div key={product.id} className="grid grid-cols-[120px_1fr_auto] gap-5 items-center border-b border-border pb-6">
                  <Link to="/product/$id" params={{ id: product.id }} className="block w-[120px] aspect-square bg-secondary rounded-xl overflow-hidden">
                    <img src={product.image} alt={product.title} className="h-full w-full object-cover" />
                  </Link>
                  <div className="min-w-0">
                    <p className="text-[11px] tracking-[0.2em] text-muted-foreground uppercase">{product.brand}</p>
                    <Link to="/product/$id" params={{ id: product.id }} className="font-serif text-lg block mt-0.5 truncate hover:text-[var(--gold)]">
                      {product.title}
                    </Link>
                    <div className="text-sm font-medium mt-1">{formatPrice(product.price)}</div>
                    <div className="mt-3 inline-flex items-center border border-border rounded-full">
                      <button onClick={() => setQty(product.id, qty - 1)} className="h-9 w-9 grid place-items-center hover:bg-muted rounded-l-full"><Minus className="h-3.5 w-3.5" /></button>
                      <span className="w-8 text-center text-sm">{qty}</span>
                      <button onClick={() => setQty(product.id, qty + 1)} className="h-9 w-9 grid place-items-center hover:bg-muted rounded-r-full"><Plus className="h-3.5 w-3.5" /></button>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold">{formatPrice(product.price * qty)}</div>
                    <button onClick={() => remove(product.id)} className="mt-2 text-xs text-muted-foreground hover:text-destructive inline-flex items-center gap-1">
                      <X className="h-3 w-3" /> Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <aside className="bg-[var(--cream)] rounded-2xl p-8 h-fit sticky top-28">
              <h3 className="font-serif text-2xl">Order Summary</h3>
              <dl className="mt-6 space-y-3 text-sm">
                <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
                <div className="flex justify-between"><dt>Shipping</dt><dd>{shipping === 0 ? "Free" : formatPrice(shipping)}</dd></div>
                <div className="flex justify-between"><dt>Estimated tax</dt><dd>{formatPrice(tax)}</dd></div>
                <div className="border-t border-border pt-3 mt-3 flex justify-between text-base font-semibold">
                  <dt>Total</dt><dd>{formatPrice(total)}</dd>
                </div>
              </dl>
              <Link to="/checkout" className="mt-8 block w-full text-center h-12 rounded-full bg-foreground text-background font-medium leading-[3rem] hover:bg-foreground/90">
                Proceed to Checkout
              </Link>
              <p className="mt-4 text-xs text-muted-foreground text-center">
                Free insured shipping on orders over $500.
              </p>
            </aside>
          </div>
        )}
      </div>
    </Layout>
  );
}
