import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { ProductCard } from "@/components/ProductCard";
import { findProduct, PRODUCTS } from "@/lib/products";
import { useCart, formatPrice } from "@/lib/cart";
import { useState } from "react";
import { Heart, ShoppingBag, Shield, Truck, RefreshCw, Star, Minus, Plus } from "lucide-react";

export const Route = createFileRoute("/product/$id")({
  loader: ({ params }) => {
    const product = findProduct(params.id);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.product.title} — LuxeTime` },
          { name: "description", content: loaderData.product.description },
          { property: "og:title", content: `${loaderData.product.title} — LuxeTime` },
          { property: "og:description", content: loaderData.product.description },
          { property: "og:image", content: loaderData.product.image },
        ]
      : [],
  }),
  notFoundComponent: () => (
    <Layout>
      <div className="container-luxe py-32 text-center">
        <h1 className="font-serif text-3xl">Watch not found</h1>
        <Link to="/shop" className="mt-6 inline-block story-link">Browse the collection</Link>
      </div>
    </Layout>
  ),
  errorComponent: () => (
    <Layout>
      <div className="container-luxe py-32 text-center">
        <h1 className="font-serif text-3xl">Something went wrong</h1>
      </div>
    </Layout>
  ),
  component: ProductPage,
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  const { add, toggleWish, wishlist } = useCart();
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<"desc" | "specs" | "reviews">("desc");

  const related = PRODUCTS.filter(
    (p) => p.id !== product.id && p.category.some((c) => product.category.includes(c)),
  ).slice(0, 4);

  return (
    <Layout>
      <div className="container-luxe py-10">
        <div className="text-xs text-muted-foreground mb-8">
          <Link to="/" className="hover:text-foreground">Home</Link> /{" "}
          <Link to="/shop" className="hover:text-foreground">Shop</Link> / {product.title}
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <div className="aspect-square rounded-3xl overflow-hidden bg-secondary">
              <img src={product.image} alt={product.title} className="h-full w-full object-cover" />
            </div>
            <div className="mt-4 grid grid-cols-4 gap-3">
              {[product.image, ...PRODUCTS.slice(0, 3).map((p) => p.image)].map((src, i) => (
                <div key={i} className="aspect-square rounded-xl overflow-hidden bg-secondary cursor-pointer hover:ring-2 hover:ring-[var(--gold)]">
                  <img src={src} alt="" className="h-full w-full object-cover" />
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[11px] tracking-[0.3em] text-[var(--gold)] uppercase">{product.brand}</p>
            <h1 className="mt-2 font-serif text-4xl md:text-5xl">{product.title}</h1>
            <div className="mt-3 flex items-center gap-3 text-sm">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`h-4 w-4 ${i < Math.round(product.rating) ? "fill-[var(--gold)] text-[var(--gold)]" : "text-muted-foreground"}`} />
                ))}
              </div>
              <span className="text-muted-foreground">{product.rating} ({product.reviews} reviews)</span>
            </div>

            <div className="mt-6 flex items-baseline gap-3">
              <span className="font-serif text-4xl">{formatPrice(product.price)}</span>
              {product.oldPrice && <span className="text-lg text-muted-foreground line-through">{formatPrice(product.oldPrice)}</span>}
            </div>

            <p className="mt-6 text-muted-foreground leading-relaxed">{product.description}</p>

            <div className="mt-8 flex items-center gap-4">
              <div className="flex items-center border border-border rounded-full">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="h-12 w-12 grid place-items-center hover:bg-muted rounded-l-full"><Minus className="h-4 w-4" /></button>
                <span className="w-10 text-center text-sm font-medium">{qty}</span>
                <button onClick={() => setQty((q) => q + 1)} className="h-12 w-12 grid place-items-center hover:bg-muted rounded-r-full"><Plus className="h-4 w-4" /></button>
              </div>
              <button
                onClick={() => add(product.id, qty)}
                className="flex-1 h-12 rounded-full bg-foreground text-background font-medium hover:bg-foreground/90 flex items-center justify-center gap-2"
              >
                <ShoppingBag className="h-4 w-4" /> Add to Cart
              </button>
              <button
                onClick={() => toggleWish(product.id)}
                className={`h-12 w-12 grid place-items-center rounded-full border transition ${
                  wishlist.includes(product.id) ? "bg-foreground text-background border-foreground" : "border-border hover:border-foreground"
                }`}
                aria-label="Wishlist"
              >
                <Heart className={`h-4 w-4 ${wishlist.includes(product.id) ? "fill-current" : ""}`} />
              </button>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-3 text-xs">
              {[{ i: Shield, t: "Authenticated" }, { i: Truck, t: "Free Insured Shipping" }, { i: RefreshCw, t: "30-Day Returns" }].map((f) => (
                <div key={f.t} className="border border-border rounded-xl p-3 text-center">
                  <f.i className="h-4 w-4 mx-auto text-[var(--gold)]" />
                  <div className="mt-1.5">{f.t}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* TABS */}
        <div className="mt-20">
          <div className="flex gap-8 border-b border-border">
            {([
              ["desc", "Description"],
              ["specs", "Specifications"],
              ["reviews", `Reviews (${product.reviews})`],
            ] as const).map(([k, label]) => (
              <button
                key={k}
                onClick={() => setTab(k)}
                className={`pb-4 text-sm tracking-wide transition relative ${
                  tab === k ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {label}
                {tab === k && <span className="absolute -bottom-px inset-x-0 h-px bg-[var(--gold)]" />}
              </button>
            ))}
          </div>
          <div className="py-10 max-w-3xl">
            {tab === "desc" && <p className="text-muted-foreground leading-relaxed">{product.description}</p>}
            {tab === "specs" && (
              <dl className="divide-y divide-border">
                {Object.entries(product.specs).map(([k, v]) => (
                  <div key={k} className="grid grid-cols-2 py-3 text-sm">
                    <dt className="text-muted-foreground">{k}</dt>
                    <dd>{String(v)}</dd>
                  </div>
                ))}
              </dl>
            )}
            {tab === "reviews" && (
              <div className="space-y-6">
                {[
                  { n: "James K.", r: 5, t: "Pristine condition", q: "Exactly as described. Box, papers, and a beautiful note from the team." },
                  { n: "Sophie M.", r: 5, t: "Worth every cent", q: "Wears beautifully and the finishing is exceptional under loupe." },
                  { n: "Andrew P.", r: 4, t: "Quick shipping", q: "Arrived in 3 days insured. Would buy from LuxeTime again." },
                ].map((r) => (
                  <div key={r.n} className="border border-border rounded-2xl p-6">
                    <div className="flex justify-between">
                      <div>
                        <div className="font-medium">{r.n}</div>
                        <div className="flex gap-0.5 mt-1">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} className={`h-3.5 w-3.5 ${i < r.r ? "fill-[var(--gold)] text-[var(--gold)]" : "text-muted-foreground"}`} />
                          ))}
                        </div>
                      </div>
                      <span className="text-xs text-muted-foreground">Verified buyer</span>
                    </div>
                    <h4 className="font-serif text-lg mt-4">{r.t}</h4>
                    <p className="text-sm text-muted-foreground mt-1">{r.q}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* RELATED */}
        {related.length > 0 && (
          <section className="py-16 border-t border-border mt-10">
            <h2 className="font-serif text-3xl mb-10">You may also like</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10">
              {related.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        )}
      </div>
    </Layout>
  );
}
