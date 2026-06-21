import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Shield, Truck, RefreshCw, Award } from "lucide-react";
import heroImg from "@/assets/hero-watch.jpg";
import { PRODUCTS, CATEGORIES } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";
import { Layout } from "@/components/Layout";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LuxeTime — Luxury & Smart Watches" },
      { name: "description", content: "Discover heirloom luxury watches, smart timepieces, sport chronographs and limited editions at LuxeTime." },
    ],
  }),
  component: Home,
});

function CountdownChip() {
  const [t, setT] = useState({ h: 0, m: 0, s: 0 });
  useEffect(() => {
    const tick = () => {
      const end = new Date();
      end.setHours(24, 0, 0, 0);
      const d = Math.max(0, end.getTime() - Date.now());
      setT({
        h: Math.floor(d / 3.6e6),
        m: Math.floor((d % 3.6e6) / 6e4),
        s: Math.floor((d % 6e4) / 1000),
      });
    };
    tick();
    const i = setInterval(tick, 1000);
    return () => clearInterval(i);
  }, []);
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    <div className="flex items-center gap-2 font-mono text-sm">
      {(["h", "m", "s"] as const).map((k, i) => (
        <span key={k} className="flex items-center gap-2">
          <span className="inline-grid place-items-center min-w-12 h-12 rounded-lg bg-[var(--ink)] text-[var(--gold)] font-semibold">
            {pad(t[k])}
          </span>
          {i < 2 && <span className="text-white/40">:</span>}
        </span>
      ))}
    </div>
  );
}

function Home() {
  const featured = PRODUCTS.slice(0, 4);
  const newArrivals = PRODUCTS.filter((p) => p.badge === "new" || p.id === "rosea-diamond").slice(0, 4);
  const bestSellers = PRODUCTS.filter((p) => p.badge === "best" || p.rating >= 4.8).slice(0, 4);
  const flashSale = PRODUCTS.filter((p) => p.oldPrice).slice(0, 3);

  return (
    <Layout>
      {/* HERO */}
      <section className="relative bg-[oklch(0.08_0_0)] text-white overflow-hidden">
        <div className="container-luxe relative grid lg:grid-cols-2 gap-12 items-center py-20 lg:py-28">
          <div className="relative z-10">
            <p className="text-[11px] tracking-[0.3em] text-[var(--gold)] uppercase">The 2026 Collection</p>
            <h1 className="mt-5 font-serif text-5xl md:text-6xl lg:text-7xl leading-[1.05]">
              Timepieces for the<br />
              <span className="gold-text italic">considered life.</span>
            </h1>
            <p className="mt-6 max-w-md text-white/70 leading-relaxed">
              Curated luxury, sport and smart watches from the maisons we admire. Every piece authenticated and shipped insured worldwide.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/shop"
                className="group inline-flex items-center gap-2 rounded-full bg-[var(--gold)] text-[var(--gold-foreground)] px-7 py-3.5 text-sm font-medium hover:bg-[var(--gold-soft)] transition"
              >
                Shop Now
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </Link>
              <Link
                to="/categories"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 text-white px-7 py-3.5 text-sm font-medium hover:border-white transition"
              >
                Explore Collections
              </Link>
            </div>
            <div className="mt-12 flex gap-10 text-sm">
              <div><div className="font-serif text-2xl gold-text">28+</div><div className="text-white/50 text-xs mt-1">Maisons</div></div>
              <div><div className="font-serif text-2xl gold-text">2.4K</div><div className="text-white/50 text-xs mt-1">Timepieces</div></div>
              <div><div className="font-serif text-2xl gold-text">98%</div><div className="text-white/50 text-xs mt-1">5-star reviews</div></div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-20 rounded-full bg-[radial-gradient(circle,oklch(0.78_0.13_85/0.18),transparent_70%)] blur-3xl" />
            <img
              src={heroImg}
              alt="Featured luxury watch"
              width={1600}
              height={1024}
              className="relative w-full max-w-xl mx-auto drop-shadow-[0_30px_60px_rgba(0,0,0,0.6)]"
            />
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="border-b border-border">
        <div className="container-luxe py-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: Shield, t: "Authenticated", s: "Each piece verified" },
            { icon: Truck, t: "Insured Shipping", s: "Free over $500" },
            { icon: RefreshCw, t: "30-Day Returns", s: "No questions asked" },
            { icon: Award, t: "5-Year Warranty", s: "Maison-backed" },
          ].map((f) => (
            <div key={f.t} className="flex items-center gap-3">
              <f.icon className="h-5 w-5 text-[var(--gold)] shrink-0" />
              <div className="min-w-0">
                <div className="text-sm font-medium">{f.t}</div>
                <div className="text-xs text-muted-foreground">{f.s}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="container-luxe py-24">
        <div className="flex items-end justify-between mb-12 gap-4">
          <div>
            <p className="text-[11px] tracking-[0.3em] text-[var(--gold)] uppercase">Browse</p>
            <h2 className="mt-3 font-serif text-4xl md:text-5xl">Shop by category</h2>
          </div>
          <Link to="/categories" className="hidden sm:inline text-sm story-link">View all</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {CATEGORIES.map((c, i) => (
            <Link
              key={c.id}
              to="/categories"
              className="group relative aspect-[3/4] overflow-hidden rounded-2xl bg-secondary"
            >
              <img
                src={PRODUCTS[i % PRODUCTS.length].image}
                alt={c.name}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <div className="font-serif text-xl">{c.name}</div>
                <div className="text-xs text-white/70 mt-0.5">{c.blurb}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED */}
      <ProductGrid title="Featured Products" eyebrow="Curated" products={featured} />

      {/* FLASH SALE banner */}
      <section className="container-luxe py-16">
        <div className="rounded-3xl bg-[oklch(0.1_0_0)] text-white p-10 md:p-14 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <p className="text-[11px] tracking-[0.3em] text-[var(--gold)] uppercase">Flash Sale</p>
            <h3 className="mt-3 font-serif text-3xl md:text-4xl">
              Up to 30% off icons<br />
              <span className="gold-text italic">ends at midnight.</span>
            </h3>
            <div className="mt-6"><CountdownChip /></div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {flashSale.map((p) => (
              <Link
                key={p.id}
                to="/product/$id"
                params={{ id: p.id }}
                className="rounded-xl overflow-hidden bg-white/5 hover-lift"
              >
                <img src={p.image} alt={p.title} className="w-full aspect-square object-cover" />
                <div className="p-3">
                  <div className="text-[10px] text-white/50 uppercase tracking-widest">{p.brand}</div>
                  <div className="text-xs mt-0.5 text-[var(--gold)] font-medium">
                    -{Math.round((1 - p.price / (p.oldPrice ?? p.price)) * 100)}%
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ProductGrid title="New Arrivals" eyebrow="Fresh" products={newArrivals} />
      <ProductGrid title="Best Sellers" eyebrow="Most loved" products={bestSellers} />

      {/* TESTIMONIALS */}
      <section className="bg-[var(--cream)] py-24 mt-16">
        <div className="container-luxe">
          <div className="text-center mb-14">
            <p className="text-[11px] tracking-[0.3em] text-[var(--gold)] uppercase">Testimonials</p>
            <h2 className="mt-3 font-serif text-4xl md:text-5xl">From our collectors</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { n: "Marcus L.", r: "Singapore", q: "Impeccable curation. The Aureum is a piece I'll pass on to my son." },
              { n: "Eloise V.", r: "Paris", q: "Service that matches the watches — quiet, precise, beautiful packaging." },
              { n: "Daniel S.", r: "New York", q: "Found a discontinued reference here. Authentic, papers, perfect." },
            ].map((t) => (
              <div key={t.n} className="bg-background rounded-2xl p-8 shadow-card">
                <div className="flex gap-1 text-[var(--gold)]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>
                <p className="mt-4 font-serif text-lg leading-relaxed">"{t.q}"</p>
                <div className="mt-6 text-sm">
                  <div className="font-medium">{t.n}</div>
                  <div className="text-muted-foreground text-xs">{t.r}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="container-luxe py-24">
        <div className="rounded-3xl border border-border p-10 md:p-16 text-center max-w-3xl mx-auto">
          <p className="text-[11px] tracking-[0.3em] text-[var(--gold)] uppercase">Maison Journal</p>
          <h3 className="mt-3 font-serif text-3xl md:text-4xl">First look, first invitations.</h3>
          <p className="mt-4 text-muted-foreground">
            Join our list for new arrivals, private salon events and considered editorial.
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 h-12 px-5 rounded-full bg-secondary outline-none text-sm focus:ring-2 focus:ring-[var(--gold)]"
            />
            <button className="h-12 px-7 rounded-full bg-foreground text-background text-sm font-medium hover:bg-foreground/90">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </Layout>
  );
}

function ProductGrid({ title, eyebrow, products }: { title: string; eyebrow: string; products: typeof PRODUCTS }) {
  return (
    <section className="container-luxe py-16">
      <div className="flex items-end justify-between mb-10 gap-4">
        <div>
          <p className="text-[11px] tracking-[0.3em] text-[var(--gold)] uppercase">{eyebrow}</p>
          <h2 className="mt-3 font-serif text-4xl">{title}</h2>
        </div>
        <Link to="/shop" className="text-sm story-link hidden sm:inline">Shop all</Link>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10">
        {products.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </section>
  );
}
