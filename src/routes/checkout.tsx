import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { useCart, formatPrice } from "@/lib/cart";
import { useState } from "react";
import { Lock, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: "Checkout — LuxeTime" }] }),
  component: Checkout,
});

function Field({ label, type = "text", ...rest }: { label: string; type?: string; placeholder?: string; required?: boolean; className?: string }) {
  return (
    <label className="block">
      <span className="text-xs tracking-wide text-muted-foreground uppercase">{label}</span>
      <input
        type={type}
        {...rest}
        className="mt-1.5 w-full h-12 px-4 rounded-xl bg-secondary border border-transparent focus:border-[var(--gold)] focus:bg-background outline-none text-sm transition"
      />
    </label>
  );
}

function Checkout() {
  const { detailed, subtotal, clear } = useCart();
  const navigate = useNavigate();
  const [done, setDone] = useState(false);
  const shipping = subtotal > 500 || subtotal === 0 ? 0 : 25;
  const tax = Math.round(subtotal * 0.08);
  const total = subtotal + shipping + tax;

  if (done) {
    return (
      <Layout>
        <div className="container-luxe py-32 text-center max-w-lg mx-auto">
          <CheckCircle2 className="h-16 w-16 mx-auto text-[var(--gold)]" />
          <h1 className="mt-6 font-serif text-4xl">Thank you</h1>
          <p className="mt-4 text-muted-foreground">
            Your order has been received. A confirmation has been sent to your email.
          </p>
          <button
            onClick={() => navigate({ to: "/" })}
            className="mt-8 rounded-full bg-foreground text-background px-7 py-3 text-sm font-medium"
          >
            Continue Shopping
          </button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container-luxe py-16">
        <h1 className="font-serif text-5xl">Checkout</h1>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            clear();
            setDone(true);
            window.scrollTo({ top: 0 });
          }}
          className="mt-12 grid lg:grid-cols-[1fr_400px] gap-12"
        >
          <div className="space-y-12">
            <section>
              <h2 className="font-serif text-2xl mb-6">Contact</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Email" type="email" placeholder="you@example.com" required />
                <Field label="Phone" type="tel" placeholder="+1 (555) 000-0000" />
              </div>
            </section>

            <section>
              <h2 className="font-serif text-2xl mb-6">Shipping Address</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="First name" required />
                <Field label="Last name" required />
                <div className="sm:col-span-2"><Field label="Address" required /></div>
                <Field label="City" required />
                <Field label="Postal code" required />
                <Field label="Country" required />
                <Field label="State / Region" />
              </div>
            </section>

            <section>
              <h2 className="font-serif text-2xl mb-6 flex items-center gap-2">
                Payment <Lock className="h-4 w-4 text-muted-foreground" />
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2"><Field label="Card number" placeholder="0000 0000 0000 0000" required /></div>
                <Field label="Name on card" required />
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Expiry" placeholder="MM / YY" required />
                  <Field label="CVC" placeholder="123" required />
                </div>
              </div>
            </section>
          </div>

          <aside className="bg-[var(--cream)] rounded-2xl p-8 h-fit lg:sticky lg:top-28">
            <h3 className="font-serif text-xl">Order Summary</h3>
            <div className="mt-6 space-y-4 max-h-72 overflow-auto">
              {detailed.map(({ product, qty }) => (
                <div key={product.id} className="flex gap-3">
                  <div className="relative w-16 h-16 rounded-lg bg-background overflow-hidden shrink-0">
                    <img src={product.image} alt={product.title} className="h-full w-full object-cover" />
                    <span className="absolute -top-1.5 -right-1.5 h-5 min-w-5 px-1 rounded-full bg-foreground text-background text-[10px] grid place-items-center font-semibold">{qty}</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-muted-foreground uppercase tracking-wide">{product.brand}</p>
                    <p className="text-sm truncate">{product.title}</p>
                  </div>
                  <div className="text-sm font-medium">{formatPrice(product.price * qty)}</div>
                </div>
              ))}
            </div>
            <dl className="mt-6 space-y-2 text-sm border-t border-border pt-4">
              <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
              <div className="flex justify-between"><dt>Shipping</dt><dd>{shipping === 0 ? "Free" : formatPrice(shipping)}</dd></div>
              <div className="flex justify-between"><dt>Tax</dt><dd>{formatPrice(tax)}</dd></div>
              <div className="flex justify-between font-semibold text-base pt-2 border-t border-border mt-2"><dt>Total</dt><dd>{formatPrice(total)}</dd></div>
            </dl>
            <button
              type="submit"
              disabled={detailed.length === 0}
              className="mt-6 w-full h-12 rounded-full bg-foreground text-background font-medium hover:bg-foreground/90 disabled:opacity-50"
            >
              Place Order
            </button>
          </aside>
        </form>
      </div>
    </Layout>
  );
}
